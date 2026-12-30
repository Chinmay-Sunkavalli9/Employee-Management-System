function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        © 2026 Employee Management System. All Rights Reserved.
      </div>

      <style>{`
        .footer {
          width: 100%;
          min-height: 45px;
          background-color: #172554;
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          margin-top: auto;
          padding: 10px;
          box-sizing: border-box;
        }

        .footer-content {
          font-size: 14px;
        }
      `}</style>
    </footer>
  )
}

export default Footer