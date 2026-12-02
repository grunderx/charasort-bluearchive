dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_timezone);
dayjs.extend(window.dayjs_plugin_advancedFormat);

/** @type {CharData} */
let characterData       = [];   // Initial character data set used.
/** @type {CharData} */
let characterDataToSort = [];   // Character data set after filtering.
/** @type {Options} */
let options             = [];   // Initial option set used.

let currentVersion      = '';   // Which version of characterData and options are used.

/** @type {(boolean|boolean[])[]} */
let optTaken  = [];             // Records which options are set.

/** Save Data. Concatenated into array, joined into string (delimited by '|') and compressed with lz-string. */
let timestamp = 0;        // savedata[0]      (Unix time when sorter was started, used as initial PRNG seed and in dataset selection)
let timeTaken = 0;        // savedata[1]      (Number of ms elapsed when sorter ends, used as end-of-sort flag and in filename generation)
let choices   = '';       // savedata[2]      (String of '0', '1' and '2' that records what sorter choices are made)
let optStr    = '';       // savedata[3]      (String of '0' and '1' that denotes top-level option selection)
let suboptStr = '';       // savedata[4...n]  (String of '0' and '1' that denotes nested option selection, separated by '|')
let timeError = false;    // Shifts entire savedata array to the right by 1 and adds an empty element at savedata[0] if true.

/** Intermediate sorter data. */
let sortedIndexList = [];
let recordDataList  = [];
let parentIndexList = [];
let tiedDataList    = [];

let leftIndex       = 0;
let leftInnerIndex  = 0;
let rightIndex      = 0;
let rightInnerIndex = 0;
let battleNo        = 1;
let sortedNo        = 0;
let pointer         = 0;

/** A copy of intermediate sorter data is recorded for undo() purposes. */
let sortedIndexListPrev = [];
let recordDataListPrev  = [];
let parentIndexListPrev = [];
let tiedDataListPrev    = [];

let leftIndexPrev       = 0;
let leftInnerIndexPrev  = 0;
let rightIndexPrev      = 0;
let rightInnerIndexPrev = 0;
let battleNoPrev        = 1;
let sortedNoPrev        = 0;
let pointerPrev         = 0;

/** Miscellaneous sorter data that doesn't need to be saved for undo(). */
let finalCharacters = [];
let loading         = false;
let totalBattles    = 0;
let sorterURL       = window.location.host + window.location.pathname;
let storedSaveType  = localStorage.getItem(`${sorterURL}_saveType`);

/** Key Configs */
let actions = {
  'saveProgress': () => saveProgress('Progress'),
  'chooseLeft': () => pick('left'),
  'chooseRight': () => pick('right'),
  'chooseTie': () => pick('tie'),
  'undo': () => undo(),
  'saveLastResult': () => saveProgress('Last Result'),
  'generateResultImages': () => generateImage(),
  'generateResultTextList': () => generateTextList(),
  'start': () => start(),
  'loadProgress': () => loadProgress()
};

let preSortingKeyConfig = [
  { action: 'start', keys: ['s', '1', 'Enter'], desc: 'Start' },
  { action: 'loadProgress', keys: ['l', '2'], desc: 'Load Progress' }
];
let inSortingKeyConfig = [
  { action: 'saveProgress', keys: ['s', '3'], desc: 'Save Progress' },
  { action: 'chooseLeft', keys: ['h'], desc: 'Choose Left' },
  { action: 'chooseRight', keys: ['l'], desc: 'Choose Right' },
  { action: 'chooseTie', keys: ['k', '1'], desc: 'Tie' },
  { action: 'undo', keys: ['j', '2'], desc: 'Undo' }
];
let postSortingKeyConfig = [
  { action: 'saveLastResult', keys: ['k', '1'], desc: 'Save Last Result' },
  { action: 'generateResultImages', keys: ['j', '2'], desc: 'Generate Result with Images' },
  { action: 'generateResultTextList', keys: ['s', '3'], desc: 'Generate Result as Text' }
];

/** Client Device */
let isMobile = false;
let showMobileControls = false;

/** Initialize script. */
function init() {
  /** Determine client device. */
  let agent = navigator.userAgent.toLowerCase();
  if (agent.includes('android') || agent.includes('iphone')) {
    isMobile = true;
  }

  /** Define button behavior. */
  document.querySelector('#start-btn').addEventListener('click', start);
  document.querySelector('#load-btn').addEventListener('click', loadProgress);

  document.querySelector('#left-img-panel').addEventListener('click', () => pick('left'));
  document.querySelector('#mobile-left-btn').addEventListener('click', () => pick('left'));
  document.querySelector('#right-img-panel').addEventListener('click', () => pick('right'));
  document.querySelector('#mobile-right-btn').addEventListener('click', () => pick('right'));
  
  document.querySelector('#tie-btn').addEventListener('click', () => pick('tie'));
  document.querySelector('#mobile-tie-btn').addEventListener('click', () => pick('tie'));
  document.querySelector('#undo-btn').addEventListener('click', undo);
  document.querySelector('#mobile-undo-btn').addEventListener('click', undo);
  document.querySelector('#save-btn').addEventListener('click', () => saveProgress('Progress'));
  document.querySelector('#mobile-save-btn').addEventListener('click', () => saveProgress('Progress'));
  
  document.querySelector('#result-save-btn').addEventListener('click', () => saveProgress('Last Result'));
  document.querySelector('#result-gen-img-btn').addEventListener('click', generateImage);
  document.querySelector('#result-gen-text-btn').addEventListener('click', generateTextList);

  document.querySelector('#clear-save-btn').addEventListener('click', clearProgress);

  document.querySelector('#mobile-controls-toggle-btn').addEventListener('click', toggleMobileControls);

  /** Hide/show mobile and desktop only elements */
  if (isMobile) {
    let mobileOnlyElements = document.querySelectorAll('.mobile-only');
    mobileOnlyElements.forEach(element => {
      element.hidden = false;
    });
    
    letDesktopOnlyElements = document.querySelectorAll('.desktop-only');
    letDesktopOnlyElements.forEach(element => {
      element.hidden = true;
    })
  }

  /** Assign keyboard controls */
  document.addEventListener('keypress', (ev) => {
    let match = '';

    /** If sorting is in progress. */
    if (timestamp && !timeTaken && !loading && choices.length === battleNo - 1) {
      match = inSortingKeyConfig.find(def => def.keys.includes(ev.key));
    }
    /** If sorting has ended. */
    else if (timeTaken && choices.length === battleNo - 1) {
      match = postSortingKeyConfig.find(def => def.keys.includes(ev.key));
    /** If sorting hasn't started. */
    } else {
      match = preSortingKeyConfig.find(def => def.keys.includes(ev.key));
    }

    if (match && actions[match.action]) {
      actions[match.action]();
    }
  });

  /** Display keyboard controls */
  inSortingKeyConfig.forEach(cfg => {
    addToTableSection('in-sorting-controls-section', cfg.desc, cfg.keys.join(' / ').toUpperCase());
  });
  preSortingKeyConfig.forEach(cfg => {
    addToTableSection('pre-sorting-controls-section', cfg.desc, cfg.keys.join(' / ').toUpperCase());
  });
  // postSortingKeyConfig.forEach(cfg => {
  //   addToTableSection('post-sorting-controls-section', cfg.desc, cfg.keys.join(' / '));
  // });

  document.querySelector('#result-img-count-selector').insertAdjacentElement('beforeend', document.createElement('select'));

  /** Initialize image quantity selector for results. */
  let imgQuantity = [];

  for (let i = 0; i <= 10; i++) {
    imgQuantity.push(i)
  }

  imgQuantity.push(25, 50, 100, 999999);

  imgQuantity.forEach((qty, idx) => {
    const select = document.createElement('option');
    select.value = qty;
    select.text = qty != 999999 ? qty : "All";
    if (qty === 5) { select.selected = 'selected'; }
    document.querySelector('#result-img-count-selector > select').insertAdjacentElement('beforeend', select);
  });

  document.querySelector('#result-img-count-selector > select').addEventListener('input', (e) => {
    const imageNum = e.target.options[e.target.selectedIndex].value;
    result(Number(imageNum));
  });

  /** Show load button if save data exists. */
  if (storedSaveType) {
    document.querySelector('#load-btn > span > span').insertAdjacentText('beforeend', storedSaveType);
    document.querySelector('#load-btn').classList.remove('hidden');
  }

  setLatestDataset();

  /** Decode query string if available. */
  if (window.location.search.slice(1) !== '') decodeQuery();
}

/** Begin sorting. */
function start() {
  /** Copy data into sorting array to filter. */
  characterDataToSort = characterData.slice(0);

  /** Check selected options and convert to boolean array form. */
  optTaken = [];

  options.forEach(opt => {
    if ('sub' in opt) {
      if (!document.getElementById(`cbgroup-${opt.key}`).checked) optTaken.push(false);
      else {
        const suboptArray = opt.sub.reduce((arr, val, idx) => {
          arr.push(document.getElementById(`cb-${opt.key}-${idx}`).checked);
          return arr;
        }, []);
        optTaken.push(suboptArray);
      }
    } else { optTaken.push(document.getElementById(`cb-${opt.key}`).checked); }
  });

  /** Convert boolean array form to string form. */
  optStr    = '';
  suboptStr = '';

  optStr = optTaken
    .map(val => !!val)
    .reduce((str, val) => {
      str += val ? '1' : '0';
      return str;
    }, optStr);
  optTaken.forEach(val => {
    if (Array.isArray(val)) {
      suboptStr += '|';
      suboptStr += val.reduce((str, val) => {
        str += val ? '1' : '0';
        return str;
      }, '');
    }
  });

  /** Filter out deselected nested criteria and remove selected criteria. */
  options.forEach((opt, index) => {
    if ('sub' in opt) {
      if (optTaken[index]) {
        const subArray = optTaken[index].reduce((subList, subBool, subIndex) => {
          if (subBool) { subList.push(options[index].sub[subIndex].key); }
          return subList;
        }, []);
        characterDataToSort = characterDataToSort.filter(char => {
          if (!(opt.key in char.opts)) console.warn(`Warning: ${opt.key} not set for ${char.name}.`);
          return opt.key in char.opts && char.opts[opt.key].some(key => subArray.includes(key));
        });
      }
    } else if (optTaken[index]) {
      characterDataToSort = characterDataToSort.filter(char => !char.opts[opt.key]);
    }
  });

  if (characterDataToSort.length < 2) {
    alert('Cannot sort with less than two characters. Please reselect.');
    return;
  }

  /** Shuffle character array with timestamp seed. */
  timestamp = timestamp || new Date().getTime();
  if (new Date(timestamp) < new Date(currentVersion)) { timeError = true; }
  Math.seedrandom(timestamp);

  characterDataToSort = characterDataToSort
    .map(a => [Math.random(), a])
    .sort((a,b) => a[0] - b[0])
    .map(a => a[1]);

  /**
   * tiedDataList will keep a record of indexes on which characters are equal (i.e. tied) 
   * to another one. recordDataList will have an interim list of sorted elements during
   * the mergesort process.
   */

  recordDataList  = characterDataToSort.map(() => 0);
  tiedDataList    = characterDataToSort.map(() => -1);

  /** 
   * Put a list of indexes that we'll be sorting into sortedIndexList. These will refer back
   * to characterDataToSort.
   * 
   * Begin splitting each element into little arrays and spread them out over sortedIndexList
   * increasing its length until it become arrays of length 1 and you can't split it anymore. 
   * 
   * parentIndexList indicates each element's parent (i.e. where it was split from), except 
   * for the first element, which has no parent.
   */

  sortedIndexList[0] = characterDataToSort.map((val, idx) => idx);
  parentIndexList[0] = -1;

  let midpoint = 0;   // Indicates where to split the array.
  let marker   = 1;   // Indicates where to place our newly split array.

  for (let i = 0; i < sortedIndexList.length; i++) {
    if (sortedIndexList[i].length > 1) {
      let parent = sortedIndexList[i];
      midpoint = Math.ceil(parent.length / 2);

      sortedIndexList[marker] = parent.slice(0, midpoint);              // Split the array in half, and put the left half into the marked index.
      totalBattles += sortedIndexList[marker].length;                   // The result's length will add to our total number of comparisons.
      parentIndexList[marker] = i;                                      // Record where it came from.
      marker++;                                                         // Increment the marker to put the right half into.

      sortedIndexList[marker] = parent.slice(midpoint, parent.length);  // Put the right half next to its left half.
      totalBattles += sortedIndexList[marker].length;                   // The result's length will add to our total number of comparisons.
      parentIndexList[marker] = i;                                      // Record where it came from.
      marker++;                                                         // Rinse and repeat, until we get arrays of length 1. This is initialization of merge sort.
    }
  }

  leftIndex  = sortedIndexList.length - 2;    // Start with the second last value and...
  rightIndex = sortedIndexList.length - 1;    // the last value in the sorted list and work our way down to index 0.

  leftInnerIndex  = 0;                        // Inner indexes, because we'll be comparing the left array
  rightInnerIndex = 0;                        // to the right array, in order to merge them into one sorted array.

  /** Disable all checkboxes and hide/show appropriate parts while we preload the images. */
  document.querySelectorAll('input[type=checkbox]').forEach(cb => cb.disabled = true);
  document.querySelectorAll('.sorter-buttons > .starting').forEach(el => el.classList.add('hidden'));
  document.querySelector('.sorter-buttons > .loading').classList.remove('hidden');
  document.querySelector('.progress').classList.remove('hidden');
  loading = true;

  preloadImages().then(() => {
    loading = false;
    document.querySelector('.sorter-buttons > .loading').classList.add('hidden');
    document.querySelectorAll('.sorter-buttons > .sorting').forEach(el => el.classList.remove('hidden'));
    document.querySelectorAll('.sorter-images > .image > .image-name').forEach(el => el.classList.remove('hidden'));
    document.querySelectorAll('.sorter-images > .vs').forEach(el => el.classList.remove('hidden'));
    display();
  });
}

/** Displays the current state of the sorter. */
function display() {
  const percent         = Math.floor(sortedNo * 100 / totalBattles);
  const leftCharIndex   = sortedIndexList[leftIndex][leftInnerIndex];
  const rightCharIndex  = sortedIndexList[rightIndex][rightInnerIndex];
  const leftChar        = characterDataToSort[leftCharIndex];
  const rightChar       = characterDataToSort[rightCharIndex];

  const charNameDisp = name => {
    const charName = reduceTextWidth(name, 'Arial 12.8px', 220);
    const charTooltip = name !== charName ? name : '';
    return `<p title="${charTooltip}">${charName}</p>`;
  };

  progressBar(`Battle No. ${battleNo}`, percent);

  document.querySelector('#left-img').src = leftChar.img;
  document.querySelector('#right-img').src = rightChar.img;

  

  document.querySelector('#left-text').innerHTML = charNameDisp(leftChar.name);
  document.querySelector('#right-text').innerHTML = charNameDisp(rightChar.name);

  /** Autopick if choice has been given. */
  if (choices.length !== battleNo - 1) {
    switch (Number(choices[battleNo - 1])) {
      case 0: pick('left'); break;
      case 1: pick('right'); break;
      case 2: pick('tie'); break;
      default: break;
    }
  } else { saveProgress('Autosave'); }
}

/**
 * Sort between two character choices or tie.
 * 
 * @param {'left'|'right'|'tie'} sortType
 */
function pick(sortType) {
  if ((timeTaken && choices.length === battleNo - 1) || loading) { return; }
  else if (!timestamp) { return start(); }

  sortedIndexListPrev = sortedIndexList.slice(0);
  recordDataListPrev  = recordDataList.slice(0);
  parentIndexListPrev = parentIndexList.slice(0);
  tiedDataListPrev    = tiedDataList.slice(0);

  leftIndexPrev       = leftIndex;
  leftInnerIndexPrev  = leftInnerIndex;
  rightIndexPrev      = rightIndex;
  rightInnerIndexPrev = rightInnerIndex;
  battleNoPrev        = battleNo;
  sortedNoPrev        = sortedNo;
  pointerPrev         = pointer;

  /** 
   * For picking 'left' or 'right':
   * 
   * Input the selected character's index into recordDataList. Increment the pointer of
   * recordDataList. Then, check if there are any ties with this character, and keep
   * incrementing until we find no more ties. 
   */
  switch (sortType) {
    case 'left': {
      if (choices.length === battleNo - 1) { choices += '0'; }
      recordData('left');
      while (tiedDataList[recordDataList[pointer - 1]] != -1) {
        recordData('left');
      }
      break;
    }
    case 'right': {
      if (choices.length === battleNo - 1) { choices += '1'; }
      recordData('right');
      while (tiedDataList[recordDataList [pointer - 1]] != -1) {
        recordData('right');
      }
      break;
    }

  /** 
   * For picking 'tie' (i.e. heretics):
   * 
   * Proceed as if we picked the 'left' character. Then, we record the right character's
   * index value into the list of ties (at the left character's index) and then proceed
   * as if we picked the 'right' character.
   */
    case 'tie': {
      if (choices.length === battleNo - 1) { choices += '2'; }
      recordData('left');
      while (tiedDataList[recordDataList[pointer - 1]] != -1) {
        recordData('left');
      }
      tiedDataList[recordDataList[pointer - 1]] = sortedIndexList[rightIndex][rightInnerIndex];
      recordData('right');
      while (tiedDataList[recordDataList [pointer - 1]] != -1) {
        recordData('right');
      }
      break;
    }
    default: return;
  }

  /**
   * Once we reach the limit of the 'right' character list, we 
   * insert all of the 'left' characters into the record, or vice versa.
   */
  const leftListLen = sortedIndexList[leftIndex].length;
  const rightListLen = sortedIndexList[rightIndex].length;

  if (leftInnerIndex < leftListLen && rightInnerIndex === rightListLen) {
    while (leftInnerIndex < leftListLen) {
      recordData('left');
    }
  } else if (leftInnerIndex === leftListLen && rightInnerIndex < rightListLen) {
    while (rightInnerIndex < rightListLen) {
      recordData('right');
    }
  }

  /**
   * Once we reach the end of both 'left' and 'right' character lists, we can remove 
   * the arrays from the initial mergesort array, since they are now recorded. This
   * record is a sorted version of both lists, so we can replace their original 
   * (unsorted) parent with a sorted version. Purge the record afterwards.
   */
  if (leftInnerIndex === leftListLen && rightInnerIndex === rightListLen) {
    for (let i = 0; i < leftListLen + rightListLen; i++) {
      sortedIndexList[parentIndexList[leftIndex]][i] = recordDataList[i];
    }
    sortedIndexList.pop();
    sortedIndexList.pop();
    leftIndex = leftIndex - 2;
    rightIndex = rightIndex - 2;
    leftInnerIndex = 0;
    rightInnerIndex = 0;

    sortedIndexList.forEach((val, idx) => recordDataList[idx] = 0);
    pointer = 0;
  }

  /**
   * If, after shifting the 'left' index on the sorted list, we reach past the beginning
   * of the sorted array, that means the entire array is now sorted. The original unsorted
   * array in index 0 is now replaced with a sorted version, and we will now output this.
   */
  if (leftIndex < 0) {
    timeTaken = timeTaken || new Date().getTime() - timestamp;

    progressBar(`Battle No. ${battleNo} - Completed!`, 100);

    result();
  } else {
    battleNo++;
    display();
  }
}

/**
 * Records data in recordDataList.
 * 
 * @param {'left'|'right'} sortType Record from the left or the right character array.
 */
function recordData(sortType) {
  if (sortType === 'left') {
    recordDataList[pointer] = sortedIndexList[leftIndex][leftInnerIndex];
    leftInnerIndex++;
  } else {
    recordDataList[pointer] = sortedIndexList[rightIndex][rightInnerIndex];
    rightInnerIndex++;
  }
  
  pointer++;
  sortedNo++;
}

/**
 * Modifies the progress bar.
 * 
 * @param {string} indicator
 * @param {number} percentage
 */
function progressBar(indicator, percentage) {
  document.querySelector('.progressbattle').innerHTML = indicator;
  document.querySelector('.progressfill').style.width = `${percentage}%`;
  document.querySelector('.progresstext').innerHTML = `${percentage}%`;
}

/**
 * Shows the result of the sorter.
 * 
 * @param {number} [imageNum=5] Number of images to display. Defaults to 5.
 */
function result(imageNum = 5) {
  // Hide mobile controls
  setMobileControlsDisplay(false);

  document.querySelector('#result-img-count-selector').classList.remove('hidden');
  document.querySelector('.time.taken').classList.remove('hidden');
  document.querySelector('#results-section').classList.remove('hidden');
  document.querySelector('#results').classList.remove('hidden');
  
  document.querySelectorAll('.sorter-buttons > .sorting').forEach(el => el.classList.add('hidden'));
  // document.querySelectorAll('.sort.text').forEach(el => el.classList.add('hidden'));
  document.querySelector('#options-section').classList.add('hidden');
  document.querySelector('#info-section').classList.add('hidden');
  document.querySelector('.controls-toggle').classList.add('hidden');

  const timeStr = `This sorter was completed on <b>${dayjs(timestamp + timeTaken).format('DD MMMM YYYY HH:mm:ss z')}</b> and took <b>${msToReadableTime(timeTaken)}</b>. <br><br> <button class="btn" onclick="location.href='${location.protocol}//${sorterURL}'">Do another sorter</button>`;
  const imgRes = (char, num) => {
    const charName = reduceTextWidth(char.name, 'Arial 12px', 130);
    const charTooltip = char.name !== charName ? char.name : '';
    return `<div class="result image"><div class="rank">${num}</div><img src="${char.img}"><div class="name" title="${charTooltip}">${charName}</div></div>`;
  }
  const res = (char, num) => {
    const charName = reduceTextWidth(char.name, 'Arial 12px', 200);
    const charTooltip = char.name !== charName ? char.name : '';
    return `<div class="result"><div class="rank">${num}</div><div class="name" title="${charTooltip}">${charName}</div></div>`;
  }

  let rankNum       = 1;
  let tiedRankNum   = 1;
  let imageDisplay  = imageNum;

  const finalSortedIndexes = sortedIndexList[0].slice(0);
  const resultTable = document.querySelector('.results');
  const timeElem = document.querySelector('.time.taken');

  resultTable.innerHTML = '<div class="results-images"></div> <div class="results-column"><div id="results-list-col-1" class="results-list"></div><div id="results-list-col-2" class="results-list"></div></div>';
  timeElem.innerHTML = timeStr;

  const imagesContainer = resultTable.querySelector('.results-images');
  const listContainerCol1 = resultTable.querySelector('#results-list-col-1');
  const listContainerCol2 = resultTable.querySelector('#results-list-col-2');

  // Group the results
  const countPerColumn = Math.ceil(characterDataToSort.slice(imageNum).length / 2);
  const col1Range = [imageNum, imageNum + countPerColumn];
  const col2Range = [imageNum + countPerColumn, imageNum + countPerColumn * 2];

  characterDataToSort.forEach((val, idx) => {
    const characterIndex = finalSortedIndexes[idx];
    const character = characterDataToSort[characterIndex];
    if (imageDisplay-- > 0) {
      imagesContainer.insertAdjacentHTML('beforeend', imgRes(character, rankNum));
    } else {
      if (idx >= col1Range[0] && idx < col1Range[1]) {
        listContainerCol1.insertAdjacentHTML('beforeend', res(character, rankNum));
      } else {
        listContainerCol2.insertAdjacentHTML('beforeend', res(character, rankNum));
      }
    }
    finalCharacters.push({ rank: rankNum, name: character.name });

    if (idx < characterDataToSort.length - 1) {
      if (tiedDataList[characterIndex] === finalSortedIndexes[idx + 1]) {
        tiedRankNum++;            // Indicates how many people are tied at the same rank.
      } else {
        rankNum += tiedRankNum;   // Add it to the actual ranking, then reset it.
        tiedRankNum = 1;          // The default value is 1, so it increments as normal if no ties.
      }
    }
  });
}

/** Undo previous choice. */
function undo() {
  if (timeTaken) { return; }

  choices = battleNo === battleNoPrev ? choices : choices.slice(0, -1);

  sortedIndexList = sortedIndexListPrev.slice(0);
  recordDataList  = recordDataListPrev.slice(0);
  parentIndexList = parentIndexListPrev.slice(0);
  tiedDataList    = tiedDataListPrev.slice(0);

  leftIndex       = leftIndexPrev;
  leftInnerIndex  = leftInnerIndexPrev;
  rightIndex      = rightIndexPrev;
  rightInnerIndex = rightInnerIndexPrev;
  battleNo        = battleNoPrev;
  sortedNo        = sortedNoPrev;
  pointer         = pointerPrev;

  display();
}

/** 
 * Save progress to local browser storage.
 * 
 * @param {'Autosave'|'Progress'|'Last Result'} saveType
*/
function saveProgress(saveType) {
  const saveData = generateSavedata();

  localStorage.setItem(`${sorterURL}_saveData`, saveData);
  localStorage.setItem(`${sorterURL}_saveType`, saveType);

  if (saveType !== 'Autosave') {
    const saveURL = `${location.protocol}//${sorterURL}?${saveData}`;
    const inProgressText = 'You may click Load Progress after this to resume, or use this URL.';
    const finishedText = 'You may use this URL to share this result, or click Load Last Result to view it again.';

    window.prompt(saveType === 'Last Result' ? finishedText : inProgressText, saveURL);
  }
}

/**
 * Load progress from local browser storage.
*/
function loadProgress() {
  const saveData = localStorage.getItem(`${sorterURL}_saveData`);

  if (saveData) decodeQuery(saveData);
}

/** 
 * Clear progress from local browser storage.
*/
function clearProgress() {
  storedSaveType = '';

  localStorage.removeItem(`${sorterURL}_saveData`);
  localStorage.removeItem(`${sorterURL}_saveType`);

  document.querySelectorAll('.starting.start.sorter-control').forEach(el => el.style['grid-row'] = 'span 6');
  document.querySelectorAll('.starting.load.sorter-control').forEach(el => el.classList.add('hidden'));
}

function generateImage() {
  const timeFinished = timestamp + timeTaken;
  const tzoffset = (new Date()).getTimezoneOffset() * 60000;
  const filename = 'sort-' + (new Date(timeFinished - tzoffset)).toISOString().slice(0, -5).replace('T', '(') + ').jpg';

  // Build off-screen container
  const container = document.createElement('div');
  container.style.cssText = 'position:absolute;left:-9999px;width:1200px;padding:24px;background:#F0F4F8;font-family:Inter,Arial,sans-serif;font-size:16px;color:#3A4A34;';

  // Header
  const header = document.createElement('div');
  header.style.cssText = 'text-align:center;margin-bottom:16px;';
  header.innerHTML = `<div style="font-size:1.3em;font-weight:bold;font-family:Space Grotesk,Arial,sans-serif;">Blue Archive Character Sorter</div>
    <div style="font-size:0.75em;margin-top:4px;">Time spent: ${msToReadableTime(timeTaken)}</div>`;
  container.appendChild(header);

  // Top: image cards
  const imageSection = document.createElement('div');
  imageSection.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:16px;';

  // Bottom: text list
  const listSection = document.createElement('div');
  listSection.style.cssText = 'column-count:auto;column-width:200px;column-gap:12px;';

  // Populate from sorted data
  const finalSortedIndexes = sortedIndexList[0].slice(0);
  const imageCount = Number(document.querySelector('#result-img-count-selector > select').value) || 5;
  let rankNum = 1;
  let tiedRankNum = 1;

  characterDataToSort.forEach((val, idx) => {
    const characterIndex = finalSortedIndexes[idx];
    const character = characterDataToSort[characterIndex];

    if (idx < imageCount) {
      const card = document.createElement('div');
      card.style.cssText = 'width:100px;border:1px solid #7FB3D5;border-radius:8px;overflow:hidden;position:relative;background:white;';
      card.innerHTML = `<div style="position:absolute;top:4px;left:4px;background:#1A5276;color:#FFF;font-size:0.6em;font-weight:bold;width:18px;height:18px;line-height:18px;border-radius:50%;text-align:center;">${rankNum}</div>
        <img src="${character.img}" style="width:100%;display:block;">
        <div style="padding:3px 2px;font-size:0.6em;font-weight:bold;text-align:center;background:rgba(26,82,118,0.8);color:#FFF;position:absolute;bottom:0;left:0;right:0;">${character.name}</div>`;
      imageSection.appendChild(card);
    }

    const row = document.createElement('div');
    row.style.cssText = `display:flex;align-items:center;padding:2px 6px;font-size:0.65em;border-bottom:1px solid #7FB3D5;break-inside:avoid;${idx % 2 === 0 ? 'background:#F0F4F8;' : ''}`;
    row.innerHTML = `<span style="width:30px;font-weight:bold;text-align:right;margin-right:8px;flex-shrink:0;">${rankNum}</span><span>${character.name}</span>`;
    listSection.appendChild(row);

    if (idx < characterDataToSort.length - 1) {
      if (tiedDataList[characterIndex] === finalSortedIndexes[idx + 1]) {
        tiedRankNum++;
      } else {
        rankNum += tiedRankNum;
        tiedRankNum = 1;
      }
    }
  });

  container.appendChild(imageSection);
  container.appendChild(listSection);
  document.body.appendChild(container);

  html2canvas(container).then(canvas => {
    document.body.removeChild(container);
    const dataURL = canvas.toDataURL('image/jpeg', 0.6);
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = filename || 'result.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

function generateTextList() {
  const data = finalCharacters.reduce((str, char) => {
    str += `${char.rank}. ${char.name}<br>`;
    return str;
  }, '');
  const oWindow = window.open("", "", "height=640,width=480");
  oWindow.document.write(data);
}

function generateSavedata() {
  const saveData = `${timeError?'|':''}${timestamp}|${timeTaken}|${choices}|${optStr}${suboptStr}`;
  return LZString.compressToEncodedURIComponent(saveData);
}

/** Retrieve latest character data and options from dataset. */
function setLatestDataset() {
  /** Set some defaults. */
  timestamp = 0;
  timeTaken = 0;
  choices   = '';

  const latestDateIndex = Object.keys(dataSet)
    .map(date => new Date(date))
    .reduce((latestDateIndex, currentDate, currentIndex, array) => {
      return currentDate > array[latestDateIndex] ? currentIndex : latestDateIndex;
    }, 0);
  currentVersion = Object.keys(dataSet)[latestDateIndex];

  characterData = dataSet[currentVersion].characterData;
  options = dataSet[currentVersion].options;

  populateOptions();
}

/** Populate option list. */
function populateOptions() {
  const optList = document.querySelector('.options');
  const optInsert = (name, id, tooltip, checked = true, disabled = false) => {
    return `<label class="checkbox-wrapper" title="${tooltip?tooltip:name}"><input id="cb-${id}" type="checkbox" ${checked?'checked':''} ${disabled?'disabled':''}> <span class=checkbox-label>${name}</span></label>`;
  };
  const optInsertLarge = (name, id, tooltip, checked = true) => {
    return `<label class="checkbox-wrapper-wide" title="${tooltip?tooltip:name}"><input id="cbgroup-${id}" type="checkbox" ${checked?'checked':''}> <span class=checkbox-label>${name}</span></label>`;
  };

  /** Clear out any previous options. */
  optList.innerHTML = '';

  /** Insert sorter options and set grouped option behavior. */
  options.forEach(opt => {
    if ('sub' in opt) {
      optList.insertAdjacentHTML('beforeend', optInsertLarge(opt.name, opt.key, opt.tooltip, opt.checked));
      opt.sub.forEach((subopt, subindex) => {
        optList.insertAdjacentHTML('beforeend', optInsert(subopt.name, `${opt.key}-${subindex}`, subopt.tooltip, subopt.checked, opt.checked === false));
      });
      optList.insertAdjacentHTML('beforeend', '<hr>');

      const groupbox = document.getElementById(`cbgroup-${opt.key}`);

      groupbox.parentElement.addEventListener('click', () => {
        opt.sub.forEach((subopt, subindex) => {
          document.getElementById(`cb-${opt.key}-${subindex}`).disabled = !groupbox.checked;
          if (groupbox.checked) { document.getElementById(`cb-${opt.key}-${subindex}`).checked = true; }
        });
      });
    } else {
      optList.insertAdjacentHTML('beforeend', optInsert(opt.name, opt.key, opt.tooltip, opt.checked));
    }
  });
}

/**
 * Decodes compressed shareable link query string.
 * @param {string} queryString
 */
function decodeQuery(queryString = window.location.search.slice(1)) {
  let successfulLoad;

  try {
    /** 
     * Retrieve data from compressed string. 
     * @type {string[]}
     */
    const decoded = LZString.decompressFromEncodedURIComponent(queryString).split('|');
    if (!decoded[0]) {
      decoded.splice(0, 1);
      timeError = true;
    }

    timestamp = Number(decoded.splice(0, 1)[0]);
    timeTaken = Number(decoded.splice(0, 1)[0]);
    choices   = decoded.splice(0, 1)[0];

    const optDecoded    = decoded.splice(0, 1)[0];
    const suboptDecoded = decoded.slice(0);

    /** 
     * Get latest data set version from before the timestamp.
     * If timestamp is before or after any of the datasets, get the closest one.
     * If timestamp is between any of the datasets, get the one in the past, but if timeError is set, get the one in the future.
     */
    const seedDate = { str: timestamp, val: new Date(timestamp) };
    const dateMap = Object.keys(dataSet)
      .map(date => {
        return { str: date, val: new Date(date) };
      })
    const beforeDateIndex = dateMap
      .reduce((prevIndex, currDate, currIndex) => {
        return currDate.val < seedDate.val ? currIndex : prevIndex;
      }, -1);
    const afterDateIndex = dateMap.findIndex(date => date.val > seedDate.val);
    
    if (beforeDateIndex === -1) {
      currentVersion = dateMap[afterDateIndex].str;
    } else if (afterDateIndex === -1) {
      currentVersion = dateMap[beforeDateIndex].str;
    } else {
      currentVersion = dateMap[timeError ? afterDateIndex : beforeDateIndex].str;
    }

    options = dataSet[currentVersion].options;
    characterData = dataSet[currentVersion].characterData;

    /** Populate option list and decode options selected. */
    populateOptions();

    let suboptDecodedIndex = 0;
    options.forEach((opt, index) => {
      if ('sub' in opt) {
        const optIsTrue = optDecoded[index] === '1';
        document.getElementById(`cbgroup-${opt.key}`).checked = optIsTrue;
        opt.sub.forEach((subopt, subindex) => {
          const subIsTrue = optIsTrue ? suboptDecoded[suboptDecodedIndex][subindex] === '1' : true;
          document.getElementById(`cb-${opt.key}-${subindex}`).checked = subIsTrue;
          document.getElementById(`cb-${opt.key}-${subindex}`).disabled = optIsTrue;
        });
        suboptDecodedIndex = suboptDecodedIndex + optIsTrue ? 1 : 0;
      } else { document.getElementById(`cb-${opt.key}`).checked = optDecoded[index] === '1'; }
    });

    successfulLoad = true;
  } catch (err) {
    console.error(`Error loading shareable link: ${err}`);
    setLatestDataset(); // Restore to default function if loading link does not work.
  }

  if (successfulLoad) { start(); }
}

/** 
 * Preloads images in the filtered character data and converts to base64 representation.
*/
function preloadImages() {
  const totalLength = characterDataToSort.length;
  let imagesLoaded = 0;

  const loadImage = async (src) => {
    const blob = await fetch(src).then(res => res.blob());
    return new Promise((res, rej) => {
      const reader = new FileReader();
      reader.onload = ev => {
        progressBar(`Loading Image ${++imagesLoaded}`, Math.floor(imagesLoaded * 100 / totalLength));
        res(ev.target.result);
      };
      reader.onerror = rej;
      reader.readAsDataURL(blob);
    });
  };

  return Promise.all(characterDataToSort.map(async (char, idx) => {
    characterDataToSort[idx].img = await loadImage(imageRoot + char.img);
  }));
}

/**
 * Returns a readable time string from milliseconds.
 * 
 * @param {number} milliseconds
 */
function msToReadableTime (milliseconds) {
  let t = Math.floor(milliseconds/1000);
  const years = Math.floor(t / 31536000);
  t = t - (years * 31536000);
  const months = Math.floor(t / 2592000);
  t = t - (months * 2592000);
  const days = Math.floor(t / 86400);
  t = t - (days * 86400);
  const hours = Math.floor(t / 3600);
  t = t - (hours * 3600);
  const minutes = Math.floor(t / 60);
  t = t - (minutes * 60);
  const content = [];
	if (years) content.push(years + " year" + (years > 1 ? "s" : ""));
	if (months) content.push(months + " month" + (months > 1 ? "s" : ""));
	if (days) content.push(days + " day" + (days > 1 ? "s" : ""));
	if (hours) content.push(hours + " hour"  + (hours > 1 ? "s" : ""));
	if (minutes) content.push(minutes + " minute" + (minutes > 1 ? "s" : ""));
	if (t) content.push(t + " second" + (t > 1 ? "s" : ""));
  return content.slice(0,3).join(', ');
}

/**
 * Reduces text to a certain rendered width.
 *
 * @param {string} text Text to reduce.
 * @param {string} font Font applied to text. Example "12px Arial".
 * @param {number} width Width of desired width in px.
 */
function reduceTextWidth(text, font, width) {
  const canvas = reduceTextWidth.canvas || (reduceTextWidth.canvas = document.createElement("canvas"));
  const context = canvas.getContext("2d");
  context.font = font;
  if (context.measureText(text).width < width * 0.8) {
    return text;
  } else {
    let reducedText = text;
    while (context.measureText(reducedText).width + context.measureText('..').width > width * 0.8) {
      reducedText = reducedText.slice(0, -1);
    }
    return reducedText + '..';
  }
}

function addToTableSection(sectionId, leftText, rightText) {
  let section = document.getElementById(sectionId);
  let newRow = section.insertRow(-1);
  let cell1 = newRow.insertCell(0);
  let cell2 = newRow.insertCell(1);
  cell1.textContent = leftText;
  cell1.classList.add('left');
  cell2.textContent = rightText;
  cell2.classList.add('right');
}

function setMobileControlsDisplay(show) {
  let toggleBtn = document.getElementById('mobile-controls-toggle-btn');
  let mobileControls = document.getElementById('mobile-controls');
  let btnText = show ? 'Hide Mobile Controls' : 'Show Mobile Controls';
  toggleBtn.textContent = btnText;
  mobileControls.hidden = !show;
  showMobileControls = show;
}

function toggleMobileControls() {
  /** Show controls */
  if (!showMobileControls) {
    setMobileControlsDisplay(true);
  /** Hide controls */
  } else {
    setMobileControlsDisplay(false);
  }
}

window.onload = init;
