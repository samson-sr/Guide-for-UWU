
var ROADMAPS = {

  writing: [
    {
      icon: '📖',
      title: 'Understand the Topic',
      desc:  'Read the assignment brief carefully. Note the word count, format, and what the question is really asking. Ask your lecturer if anything is unclear.'
    },
    {
      icon: '🔍',
      title: 'Research and Gather Sources',
      desc:  'Use the library, Google Scholar, and reliable websites. Aim for at least 5 good references. Avoid using unreliable sources.'
    },
    {
      icon: '📝',
      title: 'Create an Outline',
      desc:  'Plan your Introduction, Body paragraphs, and Conclusion before writing. List the main points for each section. A clear outline makes writing much easier.'
    },
    {
      icon: '✍️',
      title: 'Write the Draft',
      desc:  'Write using your outline as a guide. Do not worry about perfection in this stage. Focus on getting your ideas down first, then improve later.'
    },
    {
      icon: '✅',
      title: 'Review and Submit',
      desc:  'Check grammar, spelling, and references. Make sure you have followed the format guidelines. Read it one final time before submitting.'
    }
  ],

  coding: [
    {
      icon: '📋',
      title: 'Understand the Requirements',
      desc:  'Read the specification fully. List what inputs and outputs are expected, and what constraints apply. Find any sample test cases provided.'
    },
    {
      icon: '🗺️',
      title: 'Plan Your Solution',
      desc:  'Write pseudocode or draw a flowchart before touching the keyboard. Decide which functions and data structures you will use. Planning saves debugging time.'
    },
    {
      icon: '💻',
      title: 'Write the Code',
      desc:  'Implement step by step. Write small, testable functions. Add comments as you go. Readable code is easier to debug and often earns more marks.'
    },
    {
      icon: '🐛',
      title: 'Test and Debug',
      desc:  'Run normal cases, edge cases, and invalid inputs. Fix any errors you find. Make sure the output matches what was expected in the specification.'
    },
    {
      icon: '📤',
      title: 'Document and Submit',
      desc:  'Clean up your comments, write a README or report if required, and check the submission format before you upload on time.'
    }
  ],

  lab: [
    {
      icon: '🔬',
      title: 'Review Your Experiment Data',
      desc:  'Go through all the readings and measurements you recorded in the lab. Check for missing values or obvious errors before you start writing.'
    },
    {
      icon: '📊',
      title: 'Analyse the Results',
      desc:  'Organise data into tables and graphs. Look for trends, patterns, and any unexpected results. Double-check your calculations.'
    },
    {
      icon: '📝',
      title: 'Write Introduction and Method',
      desc:  'Explain the theory behind the experiment. Write the materials and method section step by step. Include diagrams where helpful.'
    },
    {
      icon: '💬',
      title: 'Write Results and Discussion',
      desc:  'Present your results and explain what they mean. Compare expected and actual outcomes. Mention any sources of error and your conclusions.'
    },
    {
      icon: '✅',
      title: 'Format and Submit',
      desc:  'Check that font, margins, and referencing style match what was asked for. Make sure all sections are complete before submitting.'
    }
  ],

  presentation: [
    {
      icon: '🔍',
      title: 'Research the Topic',
      desc:  'Gather key facts, statistics, and real-world examples. Understand the topic deeply so you can explain it clearly to your audience.'
    },
    {
      icon: '📋',
      title: 'Plan the Content',
      desc:  'Map out the flow: Hook, Background, Main Points (3 to 5), Conclusion, and Q&A. Decide how much time to spend on each section.'
    },
    {
      icon: '🎨',
      title: 'Design the Slides',
      desc:  'Create slides in PowerPoint or Google Slides. Keep the design simple and clean. Use more visuals and less text. Minimum font size should be 24pt.'
    },
    {
      icon: '🎤',
      title: 'Practise Delivery',
      desc:  'Time yourself with a timer. Practise your voice clarity, pace, and eye contact. Try presenting in front of friends or family at least once.'
    },
    {
      icon: '🌟',
      title: 'Check Everything and Present',
      desc:  'Check your slides one final time. Test your equipment (projector, clicker, laptop) before the session. Speak clearly and confidently.'
    }
  ],

  practical: [
    {
      icon: '📖',
      title: 'Understand the Task',
      desc:  'Read the assignment brief fully. Identify the objectives, what you need to deliver, and how marks are awarded. Ask if anything is unclear.'
    },
    {
      icon: '🧰',
      title: 'Gather Materials and Resources',
      desc:  'Collect the tools and materials you need. Organise your workspace. Review any safety guidelines before starting.'
    },
    {
      icon: '⚙️',
      title: 'Complete the Task',
      desc:  'Work through the task step by step. Take notes and photos as you go. If you hit a problem, document it and how you solved it.'
    },
    {
      icon: '📝',
      title: 'Record Your Findings',
      desc:  'Write up your results, observations, and measurements clearly. Include photos or data as evidence. Explain any challenges you faced.'
    },
    {
      icon: '✅',
      title: 'Review and Submit',
      desc:  'Go through the requirements checklist. Make sure your work is presented neatly. Submit before the deadline.'
    }
  ]
};

var RADIUS        = 54;
var CIRCUMFERENCE = 2 * Math.PI * RADIUS;  
var timerInterval = null;                   
var typeSelect     = document.getElementById('assign-type');
var startInput     = document.getElementById('start-date');
var endInput       = document.getElementById('end-date');
var trackBtn       = document.getElementById('track-btn');
var errorMsg       = document.getElementById('error-msg');
var resultSection  = document.getElementById('tracker-result');
var roadmapSection = document.getElementById('roadmap-section');
var ringProgress   = document.getElementById('ring-progress');
var ringPct        = document.getElementById('ring-pct');
var statusPill     = document.getElementById('status-pill');

trackBtn.addEventListener('click', function () {

  var typeVal  = typeSelect.value;
  var startVal = startInput.value;
  var endVal   = endInput.value;

 
  if (!startVal || !endVal) {
    showError('Please enter both a Start Date and a Deadline.');
    return;
  }

  var startDate = new Date(startVal);
  var endDate   = new Date(endVal);
  endDate.setHours(23, 59, 59, 999); 

  // End date must be after start date
  if (endDate <= startDate) {
    showError('The Deadline must be later than the Start Date.');
    return;
  }

  
  if (timerInterval) clearInterval(timerInterval);

  // Error hide
  if (errorMsg) errorMsg.style.display = 'none';

  
  resultSection.style.display  = 'block';
  roadmapSection.style.display = 'block';

  // Smooth scroll
  setTimeout(function () {
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 80);

  ringProgress.style.strokeDashoffset = CIRCUMFERENCE;

  // Immediate first update, then every second
  setTimeout(function () { updateTracker(startDate, endDate); }, 200);
  timerInterval = setInterval(function () {
    updateTracker(startDate, endDate);
  }, 1000);

  // Roadmap build
  buildRoadmap(typeVal, startDate, endDate);
});

function updateTracker(startDate, endDate) {
  var now = new Date();

  var totalMs     = endDate - startDate;         
  var elapsedMs   = now    - startDate;          
  var remainingMs = endDate - now;               

  var totalDays   = Math.ceil(totalMs / 86400000);
  var elapsedDays = Math.max(0, Math.floor(elapsedMs / 86400000));

  var pct = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));

  // Update day summary
  var elTotal   = document.getElementById('total-days');
  var elElapsed = document.getElementById('elapsed-days');
  if (elTotal)   elTotal.textContent   = totalDays;
  if (elElapsed) elElapsed.textContent = Math.min(elapsedDays, totalDays);

  // Countdown display update
  if (remainingMs <= 0) {
    // Deadline has passed
    setCountdown(0, 0, 0, 0);
    pct = 100;
    setStatus('Deadline has passed!', '#ef4444', 'rgba(239,68,68,0.12)');
  } else {
    // Calculate remaining time breakdown
    var remDays  = Math.floor(remainingMs / 86400000);
    var remHours = Math.floor((remainingMs % 86400000) / 3600000);
    var remMins  = Math.floor((remainingMs % 3600000)  / 60000);
    var remSecs  = Math.floor((remainingMs % 60000)    / 1000);
    setCountdown(remDays, remHours, remMins, remSecs);

    // Urgency level
    var remPct = 100 - pct;
    if      (remPct > 60) setStatus('Good progress. Keep going!',         '#22c55e', 'rgba(34,197,94,0.1)');
    else if (remPct > 35) setStatus('Time is moving. Pick up the pace.',  '#f59e0b', 'rgba(245,158,11,0.1)');
    else if (remPct > 15) setStatus('Urgent! Focus fully on this now.',   '#f97316', 'rgba(249,115,22,0.1)');
    else                  setStatus('Critical! Submit as soon as possible.','#ef4444', 'rgba(239,68,68,0.12)');
  }


  var offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
  ringProgress.style.strokeDashoffset = offset;

  
  var remP  = 100 - pct;
  var color = remP > 60 ? '#22c55e'
            : remP > 35 ? '#f59e0b'
            : remP > 15 ? '#f97316'
            : '#ef4444';

  ringProgress.style.stroke = color;
  ringPct.textContent        = Math.round(pct) + '%';
  ringPct.style.fill         = color;
}


function setCountdown(d, h, m, s) {
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var dd  = document.getElementById('cd-days');
  var dh  = document.getElementById('cd-hours');
  var dm  = document.getElementById('cd-mins');
  var ds  = document.getElementById('cd-secs');
  if (dd) dd.textContent = d;
  if (dh) dh.textContent = pad(h);
  if (dm) dm.textContent = pad(m);
  if (ds) ds.textContent = pad(s);
}


function setStatus(text, color, bg) {
  if (!statusPill) return;
  statusPill.textContent      = text;
  statusPill.style.color      = color;
  statusPill.style.background = bg;
}


function buildRoadmap(type, startDate, endDate) {
  var steps     = ROADMAPS[type];
  var container = document.getElementById('roadmap-steps');
  if (!container || !steps) return;

  var totalMs    = endDate - startDate;
  var totalDays  = Math.ceil(totalMs / 86400000);
  var daysPerStep = Math.max(1, Math.floor(totalDays / 5));  


  var today   = new Date(); today.setHours(0, 0, 0, 0);
  var sd      = new Date(startDate); sd.setHours(0, 0, 0, 0);
  var daysDone        = Math.max(0, Math.floor((today - sd) / 86400000));
  var currentStepIdx  = Math.min(4, Math.floor(daysDone / daysPerStep));

 
  var html = steps.map(function (step, i) {
    var dayStart = i * daysPerStep + 1;
    var dayEnd   = (i === 4) ? totalDays : (i + 1) * daysPerStep;
    var isDone   = i < currentStepIdx;
    var isNow    = i === currentStepIdx;

    var dotCls  = isDone ? 'step-dot done' : isNow ? 'step-dot now' : 'step-dot';
    var dotText = isDone ? '&#10003;' : (i + 1);

   
    var cardCls = isNow ? 'step-card now' : 'step-card';

    return '<div class="roadmap-step fade-up" style="transition-delay:' + (i * 0.1) + 's">'
      + '<div class="' + dotCls + '">' + dotText + '</div>'
      + '<div class="' + cardCls + '">'
        + '<div class="step-head">'
          + '<span class="step-icon">' + step.icon + '</span>'
          + '<h4>' + step.title + '</h4>'
          + '<span class="step-day-badge">Day ' + dayStart + ' &ndash; ' + dayEnd + '</span>'
          + (isNow  ? '<span class="step-now-badge">Now</span>' : '')
          + (isDone ? '<span class="step-day-badge" style="background:rgba(34,197,94,0.12);color:#86efac">Done</span>' : '')
        + '</div>'
        + '<p>' + step.desc + '</p>'
      + '</div>'
    + '</div>';
  }).join('');

  container.innerHTML = html;

  
  setTimeout(function () {
    container.querySelectorAll('.fade-up').forEach(function (el) {
      if (window.uwuObserver) window.uwuObserver.observe(el);
      else el.classList.add('visible');
    });
  }, 50);
}


function showError(msg) {
  if (!errorMsg) return;
  errorMsg.textContent   = msg;
  errorMsg.style.display = 'block';
  setTimeout(function () { errorMsg.style.display = 'none'; }, 4000);
}
