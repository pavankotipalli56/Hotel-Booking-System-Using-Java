import React from 'react'

const StatCard = ({ title, value, icon, color = 'primary' }) => {
  const colorClasses = {
    primary: { bg: 'bg-primary', text: 'text-white', iconBg: 'rgba(255, 255, 255, 0.2)' },
    success: { bg: 'bg-success', text: 'text-white', iconBg: 'rgba(255, 255, 255, 0.2)' },
    info: { bg: 'bg-info', text: 'text-white', iconBg: 'rgba(255, 255, 255, 0.2)' },
    warning: { bg: 'bg-warning', text: 'text-dark', iconBg: 'rgba(0, 0, 0, 0.1)' },
    danger: { bg: 'bg-danger', text: 'text-white', iconBg: 'rgba(255, 255, 255, 0.2)' },
    secondary: { bg: 'bg-secondary', text: 'text-white', iconBg: 'rgba(255, 255, 255, 0.2)' }
  }

  const colorClass = colorClasses[color] || colorClasses.primary

  return (
    <div className="card shadow">
      <div className={`card-body ${colorClass.bg} ${colorClass.text}`}>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h6 className="mb-2" style={{ opacity: 0.9 }}>{title}</h6>
            <h3 className="mb-0 fw-bold">{value}</h3>
          </div>
          <div 
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{ 
              width: '60px', 
              height: '60px', 
              backgroundColor: colorClass.iconBg 
            }}
          >
            <i className={`bi ${icon} fs-4`}></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatCard
