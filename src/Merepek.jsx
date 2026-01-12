import React, { useState } from 'react'; 
import { useNavigate } from "react-router-dom";

const LoginCard = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

   const navigate = useNavigate();

    const handleClick = () => {
        navigate("/reg"); // Redirect to /sign-in
    };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.leftPanel}>
          <div style={styles.logo}>Hey!</div>
          <h1 style={styles.welcome}>Hello, <strong>welcome!</strong></h1>
          <p style={styles.subtext}>
            Please Create an account before continue<br /> 
          </p>
        </div>
        <div style={styles.rightPanel}>
          <form style={styles.form} onSubmit={e => e.preventDefault()}>
            <label style={styles.label}>
              Email address
              <input
                type="email"
                placeholder="name@mail.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={styles.input}
                required
              />
            </label>
            <label style={{ ...styles.label, marginTop: 20 }}>
              Password
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={styles.input}
                required
              />
            </label>

            <div style={styles.optionsRow}>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  style={{ marginRight: 6 }}
                />
                Remember me
              </label>
              <a href="#" style={styles.forgotLink}>Forgot password?</a>
            </div>

            <div style={styles.buttonsRow}>
              <button type="submit" style={styles.loginButton}>Login</button>
              <button type="button"  onClick={handleClick} style={styles.signUpButton}>Sign up</button>
            </div>
          </form>

          <div style={styles.followText}>FOLLOW</div>
          <div style={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" style={styles.iconLink}>
              <svg height="24" width="24" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12v-9.294H9.294v-3.622H12V8.413c0-2.67 1.63-4.13 4.007-4.13 1.138 0 2.116.085 2.4.123v2.78h-1.645c-1.29 0-1.54.615-1.54 1.516v1.987h3.08l-.402 3.622h-2.678V24h5.254c.726 0 1.326-.6 1.326-1.326V1.326C24 .6 23.4 0 22.675 0z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={styles.iconLink}>
              <svg height="24" width="24" fill="#1DA1F2" viewBox="0 0 24 24">
                <path d="M23.954 4.57a10.015 10.015 0 0 1-2.825.775 4.94 4.94 0 0 0 2.163-2.724 9.86 9.86 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.38 4.482A13.94 13.94 0 0 1 1.671 3.149 4.916 4.916 0 0 0 3.195 9.72a4.903 4.903 0 0 1-2.228-.616c-.054 2.28 1.581 4.415 3.949 4.89a4.935 4.935 0 0 1-2.224.085 4.922 4.922 0 0 0 4.59 3.417 9.867 9.867 0 0 1-6.102 2.105c-.395 0-.787-.023-1.17-.068a13.945 13.945 0 0 0 7.548 2.209c9.142 0 14.307-7.721 13.995-14.646a9.936 9.936 0 0 0 2.46-2.548l-.047-.02z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={styles.iconLink}>
              <svg height="24" width="24" fill="#E1306C" viewBox="0 0 24 24">
                <path d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5zm0 2h8.5a3.75 3.75 0 0 1 3.75 3.75v8.5a3.75 3.75 0 0 1-3.75 3.75h-8.5a3.75 3.75 0 0 1-3.75-3.75v-8.5A3.75 3.75 0 0 1 7.75 4zm8.75 1.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm-4.75 1.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5zm0 2a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
    //  <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
    //   <div className="card shadow-lg" style={{ maxWidth: '700px', width: '100%' }}>
    //     <div className="row g-0">
    //       {/* Left Panel */}
    //       <div className="col-md-6 bg-primary text-white d-flex flex-column justify-content-center p-4">
    //         <div className="mb-4 fw-bold fs-5">YOUR LOGO</div>
    //         <h1 className="fs-3 mb-3">
    //           Hello, <strong>welcome!</strong>
    //         </h1>
    //         <p className="opacity-75">
    //           Lorem ipsum dolor sit amet,<br /> consectetur adipiscing elit. Phasellus nisi risus.
    //         </p>
    //       </div>

    //       {/* Right Panel */}
    //       <div className="col-md-6 p-4 d-flex flex-column justify-content-center">
    //         <form onSubmit={e => e.preventDefault()}>
    //           <div className="mb-3">
    //             <label className="form-label text-primary">Email address</label>
    //             <input
    //               type="email"
    //               className="form-control border-primary"
    //               placeholder="name@mail.com"
    //               value={email}
    //               onChange={e => setEmail(e.target.value)}
    //               required
    //             />
    //           </div>
    //           <div className="mb-3">
    //             <label className="form-label text-primary">Password</label>
    //             <input
    //               type="password"
    //               className="form-control border-primary"
    //               value={password}
    //               onChange={e => setPassword(e.target.value)}
    //               required
    //             />
    //           </div>

    //           <div className="d-flex justify-content-between align-items-center mb-3">
    //             <div className="form-check">
    //               <input
    //                 className="form-check-input"
    //                 type="checkbox"
    //                 checked={remember}
    //                 onChange={e => setRemember(e.target.checked)}
    //                 id="rememberCheck"
    //               />
    //               <label className="form-check-label text-primary" htmlFor="rememberCheck">
    //                 Remember me
    //               </label>
    //             </div>
    //             <a href="#" className="text-primary text-decoration-none">
    //               Forgot password?
    //             </a>
    //           </div>

    //           <div className="d-flex gap-2 mb-4">
    //             <button type="submit" className="btn btn-primary flex-fill">
    //               Login
    //             </button>
    //             <button type="button" className="btn btn-outline-primary flex-fill">
    //               Sign up
    //             </button>
    //           </div>
    //         </form>

    //         <div className="fw-bold text-primary mb-2">FOLLOW</div>
    //         <div className="d-flex gap-3">
    //           <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-decoration-none">
    //             <svg height="24" width="24" fill="#1877F2" viewBox="0 0 24 24">
    //               <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12v-9.294H9.294v-3.622H12V8.413c0-2.67 1.63-4.13 4.007-4.13 1.138 0 2.116.085 2.4.123v2.78h-1.645c-1.29 0-1.54.615-1.54 1.516v1.987h3.08l-.402 3.622h-2.678V24h5.254c.726 0 1.326-.6 1.326-1.326V1.326C24 .6 23.4 0 22.675 0z"/>
    //             </svg>
    //           </a>
    //           <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-decoration-none">
    //             <svg height="24" width="24" fill="#1DA1F2" viewBox="0 0 24 24">
    //               <path d="M23.954 4.57a10.015 10.015 0 0 1-2.825.775 4.94 4.94 0 0 0 2.163-2.724 9.86 9.86 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.38 4.482A13.94 13.94 0 0 1 1.671 3.149 4.916 4.916 0 0 0 3.195 9.72a4.903 4.903 0 0 1-2.228-.616c-.054 2.28 1.581 4.415 3.949 4.89a4.935 4.935 0 0 1-2.224.085 4.922 4.922 0 0 0 4.59 3.417 9.867 9.867 0 0 1-6.102 2.105c-.395 0-.787-.023-1.17-.068a13.945 13.945 0 0 0 7.548 2.209c9.142 0 14.307-7.721 13.995-14.646a9.936 9.936 0 0 0 2.46-2.548l-.047-.02z"/>
    //             </svg>
    //           </a>
    //           <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-decoration-none">
    //             <svg height="24" width="24" fill="#E1306C" viewBox="0 0 24 24">
    //               <path d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5zm0 2h8.5a3.75 3.75 0 0 1 3.75 3.75v8.5a3.75 3.75 0 0 1-3.75 3.75h-8.5a3.75 3.75 0 0 1-3.75-3.75v-8.5A3.75 3.75 0 0 1 7.75 4zm8.75 1.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm-4.75 1.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5zm0 2a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5z"/>
    //             </svg>
    //           </a>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
};

const styles = {
  page: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f8', // subtle background outside card
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    width: 700,
    height: 450,
    display: 'flex',
    borderRadius: 12,
    boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
    overflow: 'hidden',
    backgroundColor: 'white',
  },
//   leftPanel: {
//     flex: 1,
//     backgroundColor: '#4464F5',
//     color: 'white',
//     padding: '40px 30px',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'center',
//   },
    leftPanel: {
    flex: 1,
    backgroundImage: 'url("leaves.jpg")',
    backgroundSize: 'cover',      // Make the image cover the panel
    backgroundPosition: 'center', // Center the image
    color: 'white',
    padding: '40px 30px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    },

  logo: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 40,
  },
  welcome: {
    fontSize: 30,
    fontWeight: 600,
    marginBottom: 15,
    lineHeight: 1.1,
  },
  subtext: {
    fontSize: 14,
    opacity: 0.85,
    lineHeight: 1.4,
    maxWidth: 240,
  },
  rightPanel: {
    flex: 1,
    backgroundColor: 'white',
    padding: '40px 30px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  form: {
    maxWidth: 280,
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: 12,
    fontWeight: 500,
    color: '#4464F5',
    display: 'flex',
    flexDirection: 'column',
  },
  input: {
    marginTop: 8,
    padding: '10px 12px',
    fontSize: 14,
    border: '1.5px solid #4464F5',
    borderRadius: 6,
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  optionsRow: {
    marginTop: 15,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkboxLabel: {
    fontSize: 13,
    color: '#4464F5',
    display: 'flex',
    alignItems: 'center',
    userSelect: 'none',
  },
  forgotLink: {
    fontSize: 13,
    color: '#4464F5',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  buttonsRow: {
    marginTop: 28,
    display: 'flex',
    gap: 10,
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#4464F5',
    color: 'white',
    fontWeight: 600,
    padding: '12px 0',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },
  signUpButton: {
    flex: 1,
    backgroundColor: 'white',
    color: '#4464F5',
    fontWeight: 600,
    padding: '12px 0',
    border: '2px solid #4464F5',
    borderRadius: 6,
    cursor: 'pointer',
  },
  followText: {
    marginTop: 48,
    fontSize: 14,
    fontWeight: 600,
    color: '#4464F5',
  },
  socialIcons: {
    marginTop: 12,
    display: 'flex',
    gap: 20,
  },
  iconLink: {
    display: 'inline-block',
    cursor: 'pointer',
  },
};

export default LoginCard;
