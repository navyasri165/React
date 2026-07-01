import { useState, useEffect } from 'react';
import './smartstudy.css';

export default function SmartStudyPlanner() {
  // Initialize subjects from localStorage
  const [subjects, setSubjects] = useState(() => {
    const savedSubjects = localStorage.getItem('studySubjects');
    if (savedSubjects) {
      try {
        return JSON.parse(savedSubjects);
      } catch (error) {
        console.error('Error loading subjects:', error);
        return [];
      }
    }
    return [];
  });

  // Initialize goals from localStorage
  const [goals, setGoals] = useState(() => {
    const savedGoals = localStorage.getItem('studyGoals');
    if (savedGoals) {
      try {
        return JSON.parse(savedGoals);
      } catch (error) {
        console.error('Error loading goals:', error);
        return [];
      }
    }
    return [];
  });

  const [newSubject, setNewSubject] = useState('');
  const [hours, setHours] = useState('');
const [minutes, setMinutes] = useState('');
const [seconds, setSeconds] = useState('');
const [selectedSubject, setSelectedSubject] = useState('');
  const [priority, setPriority] = useState('medium');
  const [schedule, setSchedule] = useState(null);
  const [daysToStudy] = useState(7);
  const [studyHoursPerDay] = useState(4);
  const [breakMinutes] = useState(15);
  const [completedSessions, setCompletedSessions] = useState({});
  
  // Goals and Deadline features
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [newGoal, setNewGoal] = useState('');
  const [goalDeadline, setGoalDeadline] = useState('');
  const [goalSubject, setGoalSubject] = useState('');

  const selectedGoalSubject = goalSubject || (subjects.length > 0 ? subjects[0].name : '');

  // Pomodoro Timer
  const [pomodoroActive, setPomodoroActive] = useState(false);
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60);
  const [isStudySession, setIsStudySession] = useState(true);
  const [totalPomodoroSessions, setTotalPomodoroSessions] = useState(0);

  // Streak and Stats
  const [studyStreak] = useState(0);
  const [totalStudyHours] = useState(0);
  const [tasksCompleted, setTasksCompleted] = useState(0);

  // View state
  const [currentView, setCurrentView] = useState('dashboard');

  // Save subjects to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('studySubjects', JSON.stringify(subjects));
  }, [subjects]);

  // Save goals to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('studyGoals', JSON.stringify(goals));
  }, [goals]);

  // Pomodoro Timer Effect
  useEffect(() => {
    let interval;
    if (pomodoroActive && pomodoroTime > 0) {
      interval = setInterval(() => {
        setPomodoroTime((prev) => {
          if (prev <= 1) {
            if (isStudySession) {
              alert('🎉 Study session complete! Time for a break!');
              setIsStudySession(false);
              setTotalPomodoroSessions((prev) => prev + 1);
              return 5 * 60;
            } else {
              alert('✨ Break over! Ready to study again?');
              setIsStudySession(true);
              return 25 * 60;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [pomodoroActive, pomodoroTime, isStudySession]);

  // Format time for Pomodoro
  const formatPomodoroTime = (time) => {
  const hrs = Math.floor(time / 3600);
  const mins = Math.floor((time % 3600) / 60);
  const secs = time % 60;

  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

  const addSubject = () => {
  if (!newSubject.trim()) {
    alert("Please enter a subject name");
    return;
  }

  const totalSeconds =
    Number(hours) * 3600 +
    Number(minutes) * 60 +
    Number(seconds);

  if (totalSeconds <= 0) {
    alert("Enter valid study time");
    return;
  }

  const addSubject = () => {
  if (!newSubject.trim()) {
    alert("Please enter a subject name");
    return;
  }

  const totalSeconds =
    Number(hours) * 3600 +
    Number(minutes) * 60 +
    Number(seconds);

  if (totalSeconds <= 0) {
    alert("Enter valid study time");
    return;
  }

  const subject = {
    id: Date.now(),
    name: newSubject,
    totalSeconds,
    duration: totalSeconds / 3600,
    priority,
    progress: 0
  };

  setSubjects([...subjects, subject]);

  setNewSubject("");
  setHours("");
  setMinutes("");
  setSeconds("");
  setPriority("medium");

  alert(`✅ Subject "${subject.name}" added successfully!`);
};

  // Remove a subject
  const removeSubject = (id) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  // Add a goal with deadline
  const addGoal = () => {
    if (!newGoal.trim()) {
      alert('Please enter a goal description');
      return;
    }
    if (!goalSubject) {
      alert('Please select a subject');
      return;
    }
    if (!goalDeadline) {
      alert('Please set a deadline date');
      return;
    }
    
    const goal = {
      id: Date.now(),
      subject: goalSubject,
      goal: newGoal.trim(),
      deadline: goalDeadline,
      completed: false,
    };
    
    const updatedGoals = [...goals, goal];
    setGoals(updatedGoals);
    localStorage.setItem('studyGoals', JSON.stringify(updatedGoals));
    
    // Reset form
    setNewGoal('');
    setGoalDeadline('');
    setGoalSubject('');
    setShowGoalForm(false);
    
    // Show success message
    alert(`✅ Goal "${goal.goal}" added successfully!`);
  };

  // Toggle goal completion
  const toggleGoal = (id) => {
    setGoals(
      goals.map((g) =>
        g.id === id ? { ...g, completed: !g.completed } : g
      )
    );
  };

  // Remove a goal
  const removeGoal = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  // Update subject progress
  const updateSubjectProgress = (id, progress) => {
    setSubjects(
      subjects.map((s) =>
        s.id === id ? { ...s, progress: Math.min(100, progress) } : s
      )
    );
  };

  // Generate automatic schedule
  const generateSchedule = () => {
    if (subjects.length === 0) {
      alert('Please add at least one subject');
      return;
    }

    const priorityScore = { high: 3, medium: 2, low: 1 };
    const sortedSubjects = [...subjects].sort(
      (a, b) => priorityScore[b.priority] - priorityScore[a.priority]
    );

    const studySessionsPerDay = [];
    let currentSubjectIndex = 0;
    let currentDuration = sortedSubjects[currentSubjectIndex].duration;

    for (let day = 1; day <= daysToStudy; day++) {
      const daySessions = [];
      let minutesRemaining = studyHoursPerDay * 60;
      let timeSlot = `09:00`;

      while (minutesRemaining > breakMinutes && currentSubjectIndex < sortedSubjects.length) {
        const subject = sortedSubjects[currentSubjectIndex];
        const sessionDuration = Math.min(
          60,
          currentDuration * 60,
          minutesRemaining - breakMinutes
        );

        if (sessionDuration >= 30) {
          daySessions.push({
            subject: subject.name,
            priority: subject.priority,
            duration: Math.round(sessionDuration),
            startTime: timeSlot,
            endTime: addMinutesToTime(timeSlot, Math.round(sessionDuration)),
          });

          currentDuration -= sessionDuration / 60;
          minutesRemaining -= sessionDuration + breakMinutes;

          if (currentDuration <= 0 && currentSubjectIndex < sortedSubjects.length - 1) {
            currentSubjectIndex++;
            currentDuration = sortedSubjects[currentSubjectIndex].duration;
          }

          timeSlot = addMinutesToTime(timeSlot, Math.round(sessionDuration) + breakMinutes);
        } else {
          break;
        }
      }

      if (daySessions.length > 0) {
        studySessionsPerDay.push({
          day: `Day ${day}`,
          date: getDateString(day),
          sessions: daySessions,
        });
      }
    }

    setSchedule(studySessionsPerDay);
  };

  // Helper function to add minutes to time
  const addMinutesToTime = (time, minutes) => {
    const [hours, mins] = time.split(':').map(Number);
    const totalMinutes = hours * 60 + mins + minutes;
    const newHours = Math.floor(totalMinutes / 60) % 24;
    const newMins = totalMinutes % 60;
    return `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}`;
  };

  // Helper function to get date string
  const getDateString = (day) => {
    const date = new Date();
    date.setDate(date.getDate() + day - 1);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Toggle completion status of a session
  const toggleSessionCompletion = (dayIndex, sessionIndex) => {
    const sessionKey = `${dayIndex}-${sessionIndex}`;
    setCompletedSessions((prev) => ({
      ...prev,
      [sessionKey]: !prev[sessionKey],
    }));
    if (!completedSessions[sessionKey]) {
      setTasksCompleted((prev) => prev + 1);
    }
  };

  // Calculate completion stats
  const getCompletionStats = () => {
    if (!schedule) return { completed: 0, total: 0, percentage: 0 };
    const total = schedule.reduce((sum, day) => sum + day.sessions.length, 0);
    const completed = Object.values(completedSessions).filter(Boolean).length;
    return {
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  };

  // Get motivational message based on completion percentage
  const getMotivationalMessage = () => {
    const { percentage } = getCompletionStats();
    if (percentage === 0) return '🚀 Start studying now!';
    if (percentage < 25) return '💪 Great start!';
    if (percentage < 50) return '🔥 You\'re doing well!';
    if (percentage < 75) return '⭐ Almost there!';
    if (percentage < 100) return '🎯 Nearly complete!';
    return '🎉 All done! Congratulations!';
  };

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Export schedule as text
  const exportSchedule = () => {
    if (!schedule) return;
    let text = '📚 SMART STUDY SCHEDULE 📚\n\n';
    schedule.forEach((day) => {
      text += `${day.day} (${day.date})\n`;
      text += '─'.repeat(50) + '\n';
      day.sessions.forEach((session) => {
        text += `${session.startTime} - ${session.endTime} | ${session.subject} (${session.priority})\n`;
        text += `  Duration: ${session.duration} minutes\n`;
      });
      text += `Break: ${breakMinutes} minutes between sessions\n\n`;
    });
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', 'study_schedule.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="study-planner-container">
      <div className="header">
        <h1>📚 Smart Study Planner</h1>
        <p>Complete learning companion for students</p>
      </div>

      {/* Navigation */}
      <div className="nav-tabs">
        <button
          className={`nav-tab ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentView('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={`nav-tab ${currentView === 'pomodoro' ? 'active' : ''}`}
          onClick={() => setCurrentView('pomodoro')}
        >
          🍅 Pomodoro
        </button>
        <button
          className={`nav-tab ${currentView === 'subjects' ? 'active' : ''}`}
          onClick={() => setCurrentView('subjects')}
        >
          📖 Subjects
        </button>
        <button
          className={`nav-tab ${currentView === 'schedule' ? 'active' : ''}`}
          onClick={() => setCurrentView('schedule')}
        >
          📅 Schedule
        </button>
      </div>

      <div className="main-content">
        {/* Dashboard View */}
        {currentView === 'dashboard' && (
          <div className="dashboard-container">
            <div className="dashboard-grid">
              {/* Main Stats */}
              <div className="stat-card large">
                <div className="stat-icon">🎓</div>
                <div className="stat-content">
                  <h3>Total Study Hours</h3>
                  <p className="stat-value">{totalStudyHours.toFixed(1)}</p>
                  <span className="stat-unit">hours</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🔥</div>
                <div className="stat-content">
                  <h3>Study Streak</h3>
                  <p className="stat-value">{studyStreak}</p>
                  <span className="stat-unit">days</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <h3>Tasks Completed</h3>
                  <p className="stat-value">{tasksCompleted}</p>
                  <span className="stat-unit">today</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🍅</div>
                <div className="stat-content">
                  <h3>Pomodoro Sessions</h3>
                  <p className="stat-value">{totalPomodoroSessions}</p>
                  <span className="stat-unit">completed</span>
                </div>
              </div>
            </div>

            {/* Subjects Progress */}
            <div className="dashboard-section">
              <h2>📚 Subjects Progress</h2>
              <div className="subjects-progress">
                {subjects.length > 0 ? (
                  subjects.map((subject) => (
                    <div key={subject.id} className="subject-progress-card">
                      <div className="subject-header">
                        <h4>{subject.name}</h4>
                        <span className={`priority-badge ${subject.priority}`}>
                          {subject.priority === 'high' && '🔴 High'}
                          {subject.priority === 'medium' && '🟡 Medium'}
                          {subject.priority === 'low' && '🟢 Low'}
                        </span>
                      </div>
                      <div className="progress-section">
                        <div className="progress-bar-large">
                          <div
                            className="progress-fill"
                            style={{ width: `${subject.progress}%` }}
                          ></div>
                        </div>
                        <div className="progress-info">
                          <span>{subject.progress}%</span>
                          <span>{subject.duration}h needed</span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={subject.progress}
                        onChange={(e) => updateSubjectProgress(subject.id, parseInt(e.target.value))}
                        className="progress-slider"
                      />
                    </div>
                  ))
                ) : (
                  <p className="empty-message">No subjects added yet</p>
                )}
              </div>
            </div>

            {/* Upcoming Goals */}
            {goals.length > 0 && (
              <div className="dashboard-section">
                <h2>🎯 Upcoming Goals & Deadlines</h2>
                <div className="goals-list">
                  {goals.map((goal) => {
                    const daysLeft = getDaysUntilDeadline(goal.deadline);
                    const urgency = daysLeft <= 3 ? 'urgent' : daysLeft <= 7 ? 'warning' : 'normal';
                    return (
                      <div key={goal.id} className={`goal-item ${urgency} ${goal.completed ? 'completed' : ''}`}>
                        <input
                          type="checkbox"
                          checked={goal.completed}
                          onChange={() => toggleGoal(goal.id)}
                          className="goal-checkbox"
                        />
                        <div className="goal-content">
                          <h4>{goal.goal}</h4>
                          <p>{goal.subject} • Due: {new Date(goal.deadline).toLocaleDateString()}</p>
                          <span className={`days-left ${urgency}`}>
                            {daysLeft > 0 ? `${daysLeft} days left` : daysLeft === 0 ? 'Due today!' : 'Overdue!'}
                          </span>
                        </div>
                        <button
                          className="btn-remove-small"
                          onClick={() => removeGoal(goal.id)}
                        >
                          ✕
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pomodoro View */}
        {currentView === 'pomodoro' && (
          <div className="pomodoro-section">
            <div className="pomodoro-card">
  <h2>{isStudySession ? '⏱️ Study Time' : '☕ Break Time'}</h2>

  <select
    value={selectedSubject}
    onChange={(e) => {
      setSelectedSubject(e.target.value);

      const subject = subjects.find(
        (s) => s.name === e.target.value
      );

      if (subject) {
        setPomodoroTime(subject.totalSeconds);
      }
    }}
  >
    <option value="">Select Subject</option>

    {subjects.map((subject) => (
      <option key={subject.id} value={subject.name}>
        {subject.name}
      </option>
    ))}
  </select>

  <div className="pomodoro-display">
    <div className="timer-display">
      {formatPomodoroTime(pomodoroTime)}
    </div>
                <button
                  className={`btn-timer ${pomodoroActive ? 'active' : ''}`}
                  onClick={() => setPomodoroActive(!pomodoroActive)}
                >
                  {pomodoroActive ? '⏸️ Pause' : '▶️ Start'}
                </button>
                <button
                  className="btn-timer-reset"
                  onClick={() => {
                    setPomodoroActive(false);
                    setPomodoroTime(isStudySession ? 25 * 60 : 5 * 60);
                  }}
                >
                  🔄 Reset
                </button>
              </div>
              <p className="pomodoro-info">
                {isStudySession
                  ? 'Focus for 25 minutes without distractions'
                  : 'Take a break and recharge'}
              </p>
              <div className="pomodoro-stats">
                <p>Sessions completed today: <strong>{totalPomodoroSessions}</strong></p>
              </div>
            </div>
          </div>
        )}

        {/* Subjects View */}
        {currentView === 'subjects' && (
          <div className="subjects-view">
            <div className="input-section">
              <h2>📖 Add New Subject</h2>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Subject name"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSubject()}
                />
                <input
  type="number"
  placeholder="Hours"
  value={hours}
  onChange={(e) => setHours(e.target.value)}
/>

<input
  type="number"
  placeholder="Minutes"
  value={minutes}
  onChange={(e) => setMinutes(e.target.value)}
/>

<input
  type="number"
  placeholder="Seconds"
  value={seconds}
  onChange={(e) => setSeconds(e.target.value)}
/>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option value="low">🟢 Low Priority</option>
                  <option value="medium">🟡 Medium Priority</option>
                  <option value="high">🔴 High Priority</option>
                </select>
                <button className="btn-add" onClick={addSubject}>
                  + Add
                </button>
              </div>
            </div>

            {/* Goals Section */}
            <div className="goals-section">
              <div className="goals-header">
                <h2>🎯 Study Goals</h2>
                <button
                  className="btn-add-goal"
                  onClick={() => setShowGoalForm(!showGoalForm)}
                >
                  {showGoalForm ? '✕ Cancel' : '+ Add Goal'}
                </button>
              </div>

              {showGoalForm && (
                <div className="goal-form">
                  <input
                    type="text"
                    placeholder="Goal description (e.g., Complete Java Collections)"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                  />
                  <select
                    value={selectedGoalSubject}
                    onChange={(e) => setGoalSubject(e.target.value)}
                    className={!selectedGoalSubject ? 'invalid' : ''}
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.duration}h)
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={goalDeadline}
                    onChange={(e) => setGoalDeadline(e.target.value)}
                  />
                  <button 
                    className="btn-add" 
                    onClick={addGoal}
                    disabled={!newGoal.trim() || !goalSubject || !goalDeadline}
                  >
                    Create Goal
                  </button>
                </div>
              )}
            </div>

            {/* Subjects List */}
            {subjects.length > 0 && (
              <div className="subjects-list-section">
                <div className="subjects-list-header">
                  <h2>📚 Your Subjects ({subjects.length})</h2>
                  <span className="subject-count-badge">{subjects.length} {subjects.length === 1 ? 'subject' : 'subjects'} added</span>
                </div>
                <div className="subjects-list">
                  {subjects.map((subject) => (
                    <div key={subject.id} className={`subject-card priority-${subject.priority}`}>
                      <div className="subject-info">
                        <h3>{subject.name}</h3>
                        <p>{subject.duration} hours</p>
                        <span className={`priority-badge ${subject.priority}`}>
                          {subject.priority === 'high' && '🔴 High'}
                          {subject.priority === 'medium' && '🟡 Medium'}
                          {subject.priority === 'low' && '🟢 Low'}
                        </span>
                      </div>
                      <button
                        className="btn-remove"
                        onClick={() => removeSubject(subject.id)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="button-group">
              <button className="btn-generate" onClick={generateSchedule}>
                🚀 Generate Schedule
              </button>
            </div>
          </div>
        )}

        {/* Schedule View */}
        {currentView === 'schedule' && schedule && (
          <div className="schedule-section">
            <div className="schedule-header">
              <h2>📅 Your Study Schedule</h2>
              <button className="btn-export" onClick={exportSchedule}>
                📥 Export Schedule
              </button>
            </div>

            <div className="schedule-list">
              {schedule.map((daySchedule, dayIndex) => (
                <div key={dayIndex} className="day-schedule">
                  <h3>{daySchedule.day} - {daySchedule.date}</h3>
                  <div className="sessions">
                    {daySchedule.sessions.map((session, sessionIndex) => {
                      const sessionKey = `${dayIndex}-${sessionIndex}`;
                      const isCompleted = completedSessions[sessionKey];
                      return (
                        <div
                          key={sessionIndex}
                          className={`session session-${session.priority} ${isCompleted ? 'completed' : ''}`}
                        >
                          <input
                            type="checkbox"
                            className="session-checkbox"
                            checked={isCompleted || false}
                            onChange={() => toggleSessionCompletion(dayIndex, sessionIndex)}
                          />
                          <div className="session-time">
                            <span className="time">{session.startTime}</span>
                            <span className="separator">→</span>
                            <span className="time">{session.endTime}</span>
                          </div>
                          <div className="session-details">
                            <h4>{session.subject}</h4>
                            <p>
                              {Math.floor(session.duration / 60)}h{' '}
                              {session.duration % 60}min
                            </p>
                          </div>
                          {isCompleted && <span className="completion-badge">✓ Done</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="schedule-summary">
              <h3>📊 Progress Summary</h3>
              <div className="motivation-message">
                {getMotivationalMessage()}
              </div>
              <div className="progress-info">
                <span className="progress-text">
                  {getCompletionStats().completed} of {getCompletionStats().total} sessions completed
                </span>
                <span className="progress-percentage">
                  {getCompletionStats().percentage}%
                </span>
              </div>
              <div className="progress-bar-container">
                <div
                  className="progress-bar"
                  style={{ width: `${getCompletionStats().percentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {currentView === 'schedule' && !schedule && (
          <div className="empty-state">
            <h2>📅 No Schedule Generated</h2>
            <p>Go to Subjects tab and click "Generate Schedule" to create your study plan</p>
          </div>
        )}
      </div>
    </div>
  );
  }
}