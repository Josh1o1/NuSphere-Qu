const $ = id => document.getElementById(id);

const library = [
  {
    type: 'folder',
    id: 'year-1',
    name: 'Year 1',
    description: 'First-year nursing study materials.',
    icon: 'Ⅰ',
    children: [
      {
        type: 'subject',
        id: 'first-aid',
        name: 'First Aid',
        description: 'Emergency care, CPR, injuries, burns and more.',
        icon: '＋',
        ready: true,
        collections: [
          {
            name: 'First Aid',
            subjectName: 'First Aid',
            description: 'Emergency care and first-aid practice.',
            file: 'subjects/year-1/first-aid/questions.json',
            count: 35
          }
        ]
      }
    ]
  },
  {
    type: 'folder',
    id: 'year-2',
    name: 'Year 2',
    description: 'Second-year nursing study materials.',
    icon: 'Ⅱ',
    children: [
      {
        type: 'folder',
        id: 'semester-1',
        name: 'First Semester',
        description: 'Second-year, first-semester subjects.',
        icon: 'Ⅰ',
        children: [
          {
            type: 'subject',
            id: 'physiology-ii',
            name: 'Physiology II',
            description: 'Understand the functions of the human body.',
            icon: 'Ⅱ',
            ready: true,
            collections: [
              {
                name: 'RENAL PHYSIOLOGY RN',
                subjectName: 'Physiology II',
                description: 'Renal (Kidney) Physiology — 40 questions.',
                file: 'subjects/year-2/semester-1/physiology-ii/renal-physiology-rn/questions.json',
                count: 40
              },
              {
                name: 'NBB GIT RN',
                subjectName: 'Physiology II',
                description: 'Physiology of the Digestive System.',
                file: 'subjects/year-2/semester-1/physiology-ii/nbb-git-rn/questions.json',
                count: 30
              }
            ]
          },
          ...[
            'Environment Health',
            'Parasitology',
            'Fundamental II',
            'Entrepreneurship',
            'ORT',
            'Microbiology II',
            'Biochemistry II',
            'Pharmacology',
            'Inclusiveness',
            'Pathophysiology',
            'Anatomy II',
            'Psychology'
          ].map((name, index) => name === 'Microbiology II' ? ({
            type: 'subject',
            id: `year-2-subject-${index + 1}`,
            name,
            description: 'Medical Microbiology — 40 questions.',
            icon: 'Ⅱ',
            ready: true,
            collections: [
              {
                name: 'Medical Microbiology 2026',
                subjectName: 'Microbiology II',
                description: 'Comprehensive Medical Microbiology MCQ Bank — 40 questions.',
                file: 'subjects/year-2/semester-1/microbiology-ii/medical-microbiology-2026/questions.json',
                count: 40
              }
            ]
          }) : name === 'Parasitology' ? ({type:"subject",id:`year-2-subject-${index + 1}`,name,description:"Focus areas first — 73 questions.",icon:"Ⅱ",ready:true,collections:[{name:"★ Chapter 1 — Cyst vs. Trophozoite",subjectName:"Parasitology",description:"Lecturer’s focus area — 15 questions.",file:"subjects/year-2/semester-1/parasitology/parasitology-ch1-cyst-vs-trophozoite/questions.json",count:15},{name:"★ Chapter 2 — Entamoeba histolytica & Free-Living Amoebae",subjectName:"Parasitology",description:"Lecturer’s focus area — 24 questions.",file:"subjects/year-2/semester-1/parasitology/parasitology-ch2-amoebas/questions.json",count:24},{name:"★ Chapter 3.1 — Giardia lamblia & Trichomonas vaginalis",subjectName:"Parasitology",description:"Lecturer’s focus area — 21 questions.",file:"subjects/year-2/semester-1/parasitology/parasitology-ch3-1-giardia-trichomonas/questions.json",count:21},{name:"Review — Chapters 3.2 & 4.2",subjectName:"Parasitology",description:"Review — 13 questions.",file:"subjects/year-2/semester-1/parasitology/parasitology-review-3-2-4-2/questions.json",count:13}]}) : name === 'ORT' ? ({type:"subject",id:`year-2-subject-${index + 1}`,name,description:"Operating Room Technique — 80 questions.",icon:"Ⅱ",ready:true,collections:[{name:"Suturing & Instruments",subjectName:"ORT",description:"Operating Room Technique — 16 questions.",file:"subjects/year-2/semester-1/ort/ort-suturing-instruments/questions.json",count:16},{name:"Anaesthesia, PACU, Hazards & Positioning",subjectName:"ORT",description:"Operating Room Technique — 16 questions.",file:"subjects/year-2/semester-1/ort/ort-anaesthesia-pacu-hazards/questions.json",count:16},{name:"Infection Prevention & Sterilization",subjectName:"ORT",description:"Operating Room Technique — 16 questions.",file:"subjects/year-2/semester-1/ort/ort-infection-sterilization/questions.json",count:16},{name:"Intra- & Post-operative Care",subjectName:"ORT",description:"Operating Room Technique — 16 questions.",file:"subjects/year-2/semester-1/ort/ort-intra-post-operative/questions.json",count:16},{name:"Pre-operative Care",subjectName:"ORT",description:"Operating Room Technique — 16 questions.",file:"subjects/year-2/semester-1/ort/ort-pre-operative/questions.json",count:16}]}) : name === 'Psychology' ? ({type:"folder",id:`year-2-subject-${index + 1}`,name,description:"Study guide questions and the previous year exam.",icon:"Ⅱ",children:[{type:"subject",id:"psychology-study-guides",name:"Study Guide Questions",description:"Chapters 3, Stress and Pain — 75 questions.",icon:"\u2160",ready:true,collections:[{name:"Abnormal Behavior Classification (Ch. 3)",subjectName:"Psychology",description:"Psychology — 20 questions: true/false, multiple choice and short answer.",file:"subjects/year-2/semester-1/psychology/psychology-abnormal-behavior/questions.json",count:20},{name:"Stress & Stress Management",subjectName:"Psychology",description:"Psychology — 20 questions: true/false, multiple choice and short answer.",file:"subjects/year-2/semester-1/psychology/psychology-stress-management/questions.json",count:20},{name:"Pain Management",subjectName:"Psychology",description:"Psychology — 20 questions: true/false, multiple choice and short answer.",file:"subjects/year-2/semester-1/psychology/psychology-pain-management/questions.json",count:20},{name:"Matching — All Chapters",subjectName:"Psychology",description:"Psychology — 15 matching items from all chapters.",file:"subjects/year-2/semester-1/psychology/psychology-matching/questions.json",count:15}]},{type:"subject",id:"psychology-previous-exam",name:"Previous Year Exam (2024)",description:"Questions from last year’s exam — 22 questions.",icon:"\u2161",ready:true,collections:[{name:"True / False — Previous Year Exam",subjectName:"Psychology",description:"Psychology previous year exam — 10 questions.",file:"subjects/year-2/semester-1/psychology/psychology-exam-2024-true-false/questions.json",count:10},{name:"Multiple Choice — Previous Year Exam",subjectName:"Psychology",description:"Psychology previous year exam — 9 questions.",file:"subjects/year-2/semester-1/psychology/psychology-exam-2024-multiple-choice/questions.json",count:9},{name:"Short Answer — Previous Year Exam",subjectName:"Psychology",description:"Psychology previous year exam — 3 questions.",file:"subjects/year-2/semester-1/psychology/psychology-exam-2024-short-answer/questions.json",count:3}]}]}) : name === 'Inclusiveness' ? ({type:"folder",id:`year-2-subject-${index + 1}`,name,description:"Chapter One and the Final Exam.",icon:"Ⅱ",children:[{type:"subject",id:"inclusiveness-chapter-one",name:"Chapter One",description:"Understanding Disability and Vulnerability — 40 questions.",icon:"Ⅰ",ready:true,collections:[{name:"Chapter One — Understanding Disability and Vulnerability",subjectName:"Inclusiveness",description:"Inclusiveness Chapter One — 40 questions. Source: Chapter One.pptx.",file:"subjects/year-2/semester-1/inclusiveness/chapter-one/questions.json",count:40}]},{type:"subject",id:"inclusiveness-final-exam",name:"Final Exam",description:"True / False, Matching, Multiple Choice and Short Answer — 165 questions.",icon:"✦",ready:true,collections:[
{name:"Part I — True / False",subjectName:"Inclusiveness",description:"Inclusiveness final exam — 50 true/false questions.",file:"subjects/year-2/semester-1/inclusiveness/final-exam-true-false/questions.json",count:50},
{name:"Part II — Matching",subjectName:"Inclusiveness",description:"Inclusiveness final exam — 30 matching questions.",file:"subjects/year-2/semester-1/inclusiveness/final-exam-matching/questions.json",count:30},
{name:"Part III — Multiple Choice",subjectName:"Inclusiveness",description:"Inclusiveness final exam — 75 multiple-choice questions.",file:"subjects/year-2/semester-1/inclusiveness/final-exam-multiple-choice/questions.json",count:75},
{name:"Part IV — Short Answer",subjectName:"Inclusiveness",description:"Inclusiveness final exam — 10 short-answer questions.",file:"subjects/year-2/semester-1/inclusiveness/final-exam-short-answer/questions.json",count:10}
]}]}) : name === 'Fundamental II' ? ({
            type: 'subject',
            id: `year-2-subject-${index + 1}`,
            name,
            description: 'Foundation of Nursing II — Mid Exam Practice.',
            icon: 'Ⅱ',
            ready: true,
            collections: [
              {
                name: 'Mid Exam Practice',
                subjectName: 'Fundamental II',
                description: '125 MCQs across five Foundation of Nursing II topics.',
                file: 'subjects/year-2/semester-1/fundamental-ii/mid-exam-practice/questions.json',
                count: 125
              }
            ]
          }) : name === 'Pathophysiology' ? ({
            type: 'subject',
            id: `year-2-subject-${index + 1}`,
            name,
            description: 'Pathophysiology — Mid Exam Practice.',
            icon: 'Ⅱ',
            ready: true,
            collections: [
              {
                name: 'Mid Exam Practice',
                subjectName: 'Pathophysiology',
                description: '20 MCQs and 9 short-answer questions.',
                file: 'subjects/year-2/semester-1/pathophysiology/mid-exam-practice/questions.json',
                count: 29
              }
            ]
          }) : ({
            type: 'subject',
            id: `year-2-subject-${index + 1}`,
            name,
            description: 'Study materials and interactive quizzes will be added here.',
            icon: 'Ⅱ',
            ready: false,
            collections: []
          }))
        ]
      },
      {
        type: 'folder',
        id: 'semester-2',
        name: 'Second Semester',
        description: 'Second-year, second-semester subjects.',
        icon: 'Ⅱ',
        comingSoon: true,
        children: []
      }
    ]
  }
];

let questions = [];
let currentSubject = null;
let index = 0;
let choice = null;
let checked = [];
let answers = [];

let currentCollection = null;
const viewStack = [{ type: 'root' }];

function pushView(view, fragment) {
  viewStack.push(view);
  window.history.pushState(
    { nusphereView: fragment },
    '',
    window.location.pathname + window.location.search + '#' + fragment
  );
}

function goBack() {
  if (viewStack.length > 1) {
    window.history.back();
  }
}

function displayLibrary() {
  renderLibrary();
}

window.addEventListener('popstate', () => {
  if (viewStack.length > 1) viewStack.pop();
  renderLibrary();
});


function showLibrary() {
  goBack();
}

function renderLibrary() {
  const view = viewStack[viewStack.length - 1];
  const list = $('subjects-list');
  const heading = document.querySelector('#library .section-head h2');
  const labels = document.querySelectorAll('#library .section-head .small-label');
  const future = document.querySelector('#library .future');
  const librarySection = $('library');

  $('hero').classList.toggle('hidden', view.type !== 'root');
  librarySection.classList.remove('hidden');
  $('quiz').classList.add('hidden');
  $('results').classList.add('hidden');

  let items = [];
  let title = 'Choose a year';

  if (view.type === 'root') {
    items = library;
    title = 'Choose a year';
  } else if (view.type === 'folder') {
    items = view.folder.children || [];
    title = view.folder.name;
  } else if (view.type === 'subject') {
    items = view.subject.collections || [];
    title = view.subject.name;
  }

  heading.textContent = title;
  labels[0].textContent = view.type === 'root' ? 'YOUR LIBRARY' : 'STUDY LIBRARY';
  labels[1].textContent =
    `${String(items.length).padStart(2, '0')} ${view.type === 'subject' ? 'COLLECTIONS' : 'ITEMS'}`;

  let back = $('library-back');
  if (!back) {
    back = document.createElement('button');
    back.id = 'library-back';
    back.className = 'back library-back';
    back.type = 'button';
    back.addEventListener('click', goBack);
    librarySection.insertBefore(back, librarySection.firstChild);
  }

  back.classList.toggle('hidden', view.type === 'root');
  if (view.type !== 'root') {
    const parent = viewStack[viewStack.length - 2];
    const parentName = parent.type === 'root'
      ? 'Library'
      : parent.type === 'folder'
        ? parent.folder.name
        : parent.subject.name;
    back.textContent = `← ${parentName}`;
  }

  future.textContent = view.type === 'subject'
    ? 'More quiz collections from additional lecture materials will be added here.'
    : view.type === 'root'
      ? 'Choose your study year to explore its subjects and learning materials.'
      : 'More subjects and learning materials will be added as we progress.';

  list.replaceChildren();

  function addCard(item, options = {}) {
    const button = document.createElement('button');
    button.className = 'subject';
    button.type = 'button';
    button.disabled = Boolean(options.disabled);

    const icon = document.createElement('div');
    icon.className = 'subject-icon';
    icon.textContent = options.icon || item.icon || 'Ⅱ';

    const info = document.createElement('div');
    info.className = 'subject-info';

    const label = document.createElement('div');
    label.className = 'small-label';
    label.textContent = options.label || 'NURSING · AVAILABLE';

    const name = document.createElement('h3');
    name.textContent = item.name;

    const description = document.createElement('p');
    description.textContent = item.description || '';

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = options.meta || '';

    info.append(label, name, description, meta);

    const arrow = document.createElement('div');
    arrow.className = 'arrow';
    arrow.textContent = options.disabled ? '…' : '↗';

    button.append(icon, info, arrow);

    if (!options.disabled && options.onClick) {
      button.addEventListener('click', options.onClick);
    }

    list.append(button);
  }

  for (const item of items) {
    if (view.type === 'subject') {
      addCard(item, {
        label: 'QUIZ COLLECTION · AVAILABLE',
        meta: `${item.count} questions · Interactive practice`,
        icon: '▤',
        onClick: () => start({
          ...item,
          subjectName: view.subject.name
        })
      });
      continue;
    }

    if (item.type === 'folder') {
      const disabled = Boolean(item.comingSoon);
      addCard(item, {
        label: disabled ? 'COMING SOON' : 'STUDY FOLDER',
        meta: disabled ? 'Being prepared' : `${item.children.length} sections · Explore`,
        disabled,
        onClick: () => {
          pushView({ type: 'folder', folder: item }, `folder-${item.id}`);
          renderLibrary();
        }
      });
      continue;
    }

    const disabled = !item.ready;
    const collectionCount = item.collections.length;

    addCard(item, {
      label: disabled ? 'NURSING · COMING SOON' : 'NURSING · AVAILABLE',
      meta: disabled
        ? 'Study materials being prepared'
        : `${collectionCount} quiz collection${collectionCount === 1 ? '' : 's'}`,
      disabled,
      onClick: () => {
        pushView({ type: 'subject', subject: item }, `subject-${item.id}`);
        renderLibrary();
      }
    });
  }

  window.scrollTo(0, 0);
}

async function start(collection) {
  try {
    const response = await fetch(collection.file);

    if (!response.ok) {
      throw new Error(`Could not load ${collection.file}`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length !== collection.count) {
      throw new Error('The question file has an unexpected structure.');
    }

    for (const [i, q] of data.entries()) {
      const validShort =
        q.type === 'short' &&
        q.q &&
        typeof q.answer === 'string' &&
        q.answer.trim();

      const validMcq =
        q.type !== 'short' &&
        q.q &&
        Array.isArray(q.o) &&
        q.o.length >= 2 &&
        Number.isInteger(q.a) &&
        q.a >= 0 &&
        q.a < q.o.length &&
        q.e;

      if (!validShort && !validMcq) {
        throw new Error(`Invalid question data at question ${i + 1}.`);
      }
    }

    if (viewStack[viewStack.length - 1].type !== 'quiz') {
      pushView({ type: 'quiz', collection }, 'quiz');
    }

    questions = data;
    currentSubject = { name: collection.subjectName };
    currentCollection = collection;
    index = 0;
    answers = Array(questions.length).fill(null);
    checked = Array(questions.length).fill(false);

    $('hero').classList.add('hidden');
    $('library').classList.add('hidden');
    $('results').classList.add('hidden');
    $('quiz').classList.remove('hidden');

    $('subject-heading').textContent = `${collection.subjectName.toUpperCase()} · ${collection.name.toUpperCase()}`;

    render();
    window.scrollTo(0, 0);
  } catch (error) {
    alert(`Unable to open this quiz.\n${error.message}`);
  }
}

function render() {
  const q = questions[index];
  const isShort = q.type === 'short';
  choice = isShort ? null : answers[index];

  $('count').textContent =
    `QUESTION ${String(index + 1).padStart(2, '0')} / ${questions.length}`;

  $('percent').textContent =
    `${Math.round(index / questions.length * 100)}% COMPLETE`;

  $('fill').style.width = `${index / questions.length * 100}%`;
  $('section').textContent = q.g || q.topic || currentSubject.name;
  $('question').textContent = q.q;

  const details = [
    isShort ? 'SHORT ANSWER' : q.difficulty,
    q.topic,
    q.slide ? `Slide ${q.slide}` : null
  ].filter(Boolean);

  $('hint').textContent = details.length
    ? details.join(' · ')
    : isShort
      ? 'Write your answer, then check the model answer.'
      : q.t
        ? 'Choose True or False, then check your answer.'
        : 'Choose one answer, then check your answer.';

  $('answers').replaceChildren();

  if (isShort) {
    const textarea = document.createElement('textarea');
    textarea.className = 'short-response';
    textarea.placeholder = 'Write your answer here...';
    textarea.rows = 6;
    textarea.value = answers[index] || '';
    textarea.disabled = checked[index];
    textarea.setAttribute('aria-label', 'Your short answer');

    const checkButton = document.createElement('button');
    checkButton.className = 'primary short-check';
    checkButton.type = 'button';
    checkButton.textContent = 'Check Answer';
    checkButton.disabled = checked[index] || !textarea.value.trim();

    textarea.addEventListener('input', () => {
      answers[index] = textarea.value;
      checkButton.disabled = !textarea.value.trim();
    });

    checkButton.addEventListener('click', () => {
      if (!textarea.value.trim() || checked[index]) return;
      answers[index] = textarea.value.trim();
      checked[index] = true;
      render();
    });

    $('answers').append(textarea, checkButton);
  } else {
    q.o.forEach((txt, i) => {
      const button = document.createElement('button');
      button.className = 'option';
      button.type = 'button';

      const letter = document.createElement('span');
      letter.className = 'letter';
      letter.textContent = String.fromCharCode(65 + i);

      const text = document.createElement('span');
      text.textContent = txt;
      button.append(letter, text);

      if (choice === i) button.classList.add('selected');

      if (checked[index]) {
        button.disabled = true;
        if (i === q.a) button.classList.add('correct');
        else if (i === choice) button.classList.add('wrong');
      } else {
        button.addEventListener('click', () => {
          choice = i;
          answers[index] = i;

          [...$('answers').children].forEach((item, j) => {
            item.classList.toggle('selected', j === i);
          });

          $('next').disabled = false;
        });
      }

      $('answers').append(button);
    });
  }

  $('previous').disabled = index === 0;
  $('next').disabled = !checked[index] && (isShort || choice === null);
  $('next').textContent = checked[index]
    ? index === questions.length - 1 ? 'See results →' : 'Next question →'
    : isShort ? 'Answer the question above' : 'Check answer →';

  $('skip').textContent = 'Skip for now';

  if (checked[index]) showFeedback();
  else $('feedback').className = 'feedback hidden';
}

function showFeedback() {
  const q = questions[index];

  if (q.type === 'short') {
    $('feedback').className = 'feedback';
    $('feedback-title').textContent = 'Model answer';
    $('feedback-answer').textContent =
      `Your response: ${answers[index] || 'No response entered.'}`;
    $('explanation').textContent = q.answer;
  } else {
    const correct = answers[index] === q.a;

    $('feedback').className = `feedback${correct ? '' : ' wrong'}`;
    $('feedback-title').textContent = correct
      ? 'Correct. Well done.'
      : 'Not quite — learn from it.';

    $('feedback-answer').textContent = correct
      ? `Your answer: ${q.o[q.a]}`
      : `Correct answer: ${q.o[q.a]}`;

    const explanation = [q.e];

    if (q.why && Array.isArray(q.why)) {
      explanation.push(
        'Why the other options are incorrect:',
        ...q.why.map(item => `• ${item}`)
      );
    }

    $('explanation').textContent = explanation.join('\n\n');
  }

  $('fill').style.width = `${(index + 1) / questions.length * 100}%`;
  $('percent').textContent =
    `${Math.round((index + 1) / questions.length * 100)}% COMPLETE`;
}

function check() {
  if (choice === null || checked[index]) return;

  answers[index] = choice;
  checked[index] = true;

  render();
}

function next() {
  if (!checked[index]) {
    check();
    return;
  }

  if (index < questions.length - 1) {
    index++;
    render();
    window.scrollTo(0, 0);
  } else {
    results();
  }
}

function previous() {
  if (index === 0) return;

  index--;
  render();
  window.scrollTo(0, 0);
}

function skip() {
  if (checked[index]) {
    next();
    return;
  }

  answers[index] = null;

  if (index < questions.length - 1) {
    index++;
    render();
    window.scrollTo(0, 0);
  } else {
    results();
  }
}

function results() {
  $('quiz').classList.add('hidden');
  $('results').classList.remove('hidden');

  const mcqs = questions
    .map((q, i) => ({ q, i }))
    .filter(item => item.q.type !== 'short');

  const total = mcqs.reduce(
    (score, item) => score + (answers[item.i] === item.q.a ? 1 : 0),
    0
  );

  $('score').textContent = `${total} / ${mcqs.length} MCQs`;
  $('accuracy').textContent = mcqs.length
    ? `${Math.round(total / mcqs.length * 100)}%`
    : 'N/A';

  $('review').classList.add('hidden');
  $('review').replaceChildren();
  $('review-toggle').textContent = 'Review answers';

  window.scrollTo(0, 0);
}

function review() {
  const box = $('review');

  if (!box.classList.contains('hidden')) {
    box.classList.add('hidden');
    $('review-toggle').textContent = 'Review answers';
    return;
  }

  box.replaceChildren();

  questions.forEach((q, i) => {
    const article = document.createElement('article');
    const heading = document.createElement('h3');
    heading.textContent = `${i + 1}. ${q.q}`;

    const result = document.createElement('p');
    const explanation = document.createElement('p');

    if (q.type === 'short') {
      result.textContent = `Your response: ${answers[i] || 'Not answered'}`;
      result.style.color = '#315e4d';
      explanation.textContent = `Model answer: ${q.answer}`;
    } else {
      if (answers[i] === q.a) {
        result.textContent = `Correct · ${q.o[q.a]}`;
        result.style.color = '#315e4d';
      } else {
        result.textContent =
          `Correct answer · ${q.o[q.a]}` +
          (answers[i] === null
            ? ' · Skipped'
            : ` · Your answer: ${q.o[answers[i]]}`);

        result.style.color = '#a64f43';
      }

      explanation.textContent = q.e;

      if (q.why && Array.isArray(q.why)) {
        explanation.textContent +=
          `\n\nOther options: ${q.why.join(' | ')}`;
      }
    }

    article.append(heading, result, explanation);
    box.append(article);
  });

  box.classList.remove('hidden');
  $('review-toggle').textContent = 'Hide review';
  box.scrollIntoView({ behavior: 'smooth' });
}

$('previous').addEventListener('click', previous);
$('next').addEventListener('click', next);
$('skip').addEventListener('click', skip);
$('back').addEventListener('click', showLibrary);
$('restart').addEventListener('click', () => start(currentCollection));
$('review-toggle').addEventListener('click', review);

renderLibrary();
