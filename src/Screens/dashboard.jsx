import './dashboard.css'

const skills = [
  { name: 'Python', score: 50 },
  { name: 'SQL', score: 70 },
  { name: 'HTML', score: 85 },
  { name: 'CSS', score: 60 },
  { name: 'React', score: 25 },
]

export default function DashboardScreen({ job, greeting, go, file, completedCourses, onLogout }) {
  const resumeScore = file ? 78 : null
  return <div className="screen-dashboard">
    <div className="screen-dash-heading"><div><span className="screen-dash-eyebrow">YOUR LEARNING OVERVIEW</span><h1>Student Dashboard</h1><p>Welcome back, {greeting}. Keep building toward your {job} goal.</p></div><button onClick={() => go('resume')}>Update resume <span>↗</span></button></div>
    <section className="screen-dash-metrics">
      <article><small>RESUME SCORE</small><b>{resumeScore === null ? '—' : `${resumeScore} / 100`}</b><p>{resumeScore === null ? 'Upload your resume to get started' : 'Current resume score'}</p></article>
      <article><small>JOB READINESS</small><b>{resumeScore === null ? '—' : '62%'}</b><p>Target score to crack: <strong>85%</strong></p></article>
      <article><small>COURSES COMPLETED</small><b>{completedCourses} <span>/ 4</span></b><p>{Math.round(completedCourses / 4 * 100)}% learning progress</p></article>
    </section>
    <section className="screen-dash-skills"><div className="screen-dash-section-title"><div><span className="screen-dash-eyebrow">SKILL PROFICIENCY</span><h2>Your current skill levels</h2></div><button onClick={() => go('classes')}>View courses <span>→</span></button></div><div className="screen-dash-skill-list">{skills.map((skill) => <div className="screen-dash-skill" key={skill.name}><span>{skill.name}</span><div className="screen-dash-skill-track"><i style={{ width: `${skill.score}%` }}/></div><b>{skill.score}%</b></div>)}</div></section>
    <section className="screen-dash-progress"><div className="screen-dash-section-title"><div><span className="screen-dash-eyebrow">READINESS TREND</span><h2>Progress toward your target</h2><p>Build your score toward the suggested 85% job readiness mark.</p></div><span className="screen-dash-tag">TARGET&nbsp; 85%</span></div><div className="screen-dash-chart"><div className="screen-chart-y"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><svg viewBox="0 0 700 190" preserveAspectRatio="none" role="img" aria-label="Illustrative job readiness progress trend rising toward an 85 percent target"><line x1="0" y1="28" x2="700" y2="28" className="screen-chart-grid"/><line x1="0" y1="68" x2="700" y2="68" className="screen-chart-grid"/><line x1="0" y1="110" x2="700" y2="110" className="screen-chart-grid"/><line x1="0" y1="150" x2="700" y2="150" className="screen-chart-grid"/><line x1="0" y1="52" x2="700" y2="52" className="screen-chart-target"/><polyline points="0,148 115,132 230,122 345,103 460,86 575,72 700,62" className="screen-chart-line"/><circle cx="700" cy="62" r="5" className="screen-chart-point"/></svg><div className="screen-chart-x"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span><span>Week 5</span><span>Week 6</span><span>Target</span></div></div><p className="screen-dash-caption">Progress shown is an illustrative demo trend. Resume scoring and readiness should be calculated by a connected assessment service.</p></section>
  </div>
}
