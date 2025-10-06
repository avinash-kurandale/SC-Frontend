import React, { useState } from 'react';
// Ensure 'bootstrap/dist/css/bootstrap.min.css' is imported in your main entry file (e.g., index.js)

function SignupPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // --- Handlers (Same as previous examples) ---
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = (data) => {
    let validationErrors = {};
    if (!data.username.trim()) validationErrors.username = 'Username is required.';
    if (!data.email.trim()) {
      validationErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      validationErrors.email = 'Email address is invalid.';
    }
    if (data.password.length < 6) validationErrors.password = 'Password must be at least 6 characters.';
    if (data.password !== data.confirmPassword) validationErrors.confirmPassword = 'Passwords do not match.';
    return validationErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    // Placeholder for actual API call
    try {
      console.log('Submitting data:', formData);
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
      alert('Success! Account created.');
      // history.push('/login'); // Redirect
    } catch (error) {
      setErrors({ general: 'Signup failed due to a server error.' });
    } finally {
      setIsLoading(false);
    }
  };
  // --- End Handlers ---

  return (
    // INLINE CSS for full-screen centering and background
    <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f8f9fa', // Bootstrap bg-light equivalent
        padding: '20px'
    }}>
      {/* Bootstrap Card for the neat, box template */}
      <div 
        className="card shadow-lg p-4" 
        // INLINE CSS for max width
        style={{ width: '100%', maxWidth: '450px', borderRadius: '10px' }}
      >
        <div className="card-body">
          <h2 className="card-title text-center mb-4 text-primary" 
              // INLINE CSS for border under title
              style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px' }}
          >
            Create Account
          </h2>

          {/* General Error Alert */}
          {errors.general && (
            <div className="alert alert-danger" role="alert">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* 1. Username Field */}
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                type="text"
                className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
              {errors.username && <div className="invalid-feedback">{errors.username}</div>}
            </div>

            {/* 2. Email Field */}
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            {/* 3. Password Field */}
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            {/* 4. Confirm Password Field */}
            <div className="mb-4">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                type="password"
                className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
            </div>

            {/* 5. Submit Button */}
            <div className="d-grid">
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Signing Up...
                  </>
                ) : (
                  'Sign Up'
                )}
              </button>
            </div>
            
            <p className="text-center mt-3">
                Already have an account? <a href="/login">Log In</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;