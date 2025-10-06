import React, { useState, useMemo } from 'react';

// === Icon Components (Minimal SVG for Functionality) ===
// We keep the icons as they are essential structural parts of the links/search.
const Search = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const GitBranch = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>
);
const Mail = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);


// === FAQ Data ===
const faqData = [
    {
        q: "How do I create an account on StudyCreate?",
        a: "Users can sign up using email or Google account."
    },
    {
        q: "How do I log in if I already have an account?",
        a: "Enter your registered email and password, or use Google login."
    },
    {
        q: "How can I reset my password if I forget it?",
        a: "Click “Forgot Password” on the login page and follow the instructions."
    },
    {
        q: "How do I enroll in a course or learning module?",
        a: "Browse courses, select one, and click “Enroll” to start learning."
    },
];

// Helper Component for FAQ Accordion
const FAQItem = ({ question, answer }) => (
    <details style={{ borderBottom: '1px solid #ccc', padding: '10px 0', margin: '5px 0' }}>
        <summary style={{ fontWeight: 'bold', cursor: 'pointer' }}>
            {question}
        </summary>
        <div style={{ padding: '10px 20px', backgroundColor: '#f9f9f9' }}>
            <p>{answer}</p>
        </div>
    </details>
);

// Main Application Component
const App = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredFaqs = useMemo(() => {
        if (!searchTerm) return faqData;
        const lowerCaseSearch = searchTerm.toLowerCase();
        return faqData.filter(item =>
            item.q.toLowerCase().includes(lowerCaseSearch) ||
            item.a.toLowerCase().includes(lowerCaseSearch)
        );
    }, [searchTerm]);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            
            {/* 1. Header/Title Section */}
            <div style={{ textAlign: 'center', paddingBottom: '30px', borderBottom: '2px solid #333' }}>
                <h1 style={{ fontSize: '2em', marginBottom: '5px' }}>
                    StudyCreate Support Center
                </h1>
                <p>Find instant help regarding account access and course enrollment.</p>
                
                {/* Search Bar */}
                <div style={{ marginTop: '20px', position: 'relative', display: 'inline-block', width: '100%', maxWidth: '400px' }}>
                    <Search style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                        type="text"
                        placeholder="Search our FAQs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '10px 10px 10px 35px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                </div>
            </div>

            <main style={{ paddingTop: '30px', paddingBottom: '30px' }}>
                
                {/* 2. Q & A Section (FAQ) */}
                <section id="faq" style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '1.5em', textAlign: 'center', marginBottom: '20px' }}>
                        Account & Enrollment Questions
                    </h2>
                    <div style={{ border: '1px solid #eee', padding: '10px', backgroundColor: '#fff' }}>
                        {searchTerm && filteredFaqs.length === 0 && (
                            <div style={{ padding: '20px', textAlign: 'center' }}>
                                No questions found matching "{searchTerm}".
                            </div>
                        )}
                        {filteredFaqs.map((item, index) => (
                            <FAQItem key={index} question={item.q} answer={item.a} />
                        ))}
                    </div>
                </section>

                {/* 3. Contact Us / Report Bug */}
                <section id="contact" style={{ padding: '20px', border: '1px solid #ddd', backgroundColor: '#f0f0f0', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '1.5em', marginBottom: '10px' }}>
                        Need Further Assistance?
                    </h2>
                    <p style={{ marginBottom: '20px' }}>
                        If your question wasn't answered above, please use the links below to get in touch.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
                        <a 
                            href="https://github.com/avinash-kurandale" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            style={{ padding: '10px 15px', backgroundColor: '#cc0000', color: 'white', textDecoration: 'none', borderRadius: '4px', display: 'flex', alignItems: 'center' }}
                        >
                            <GitBranch /> Report a Bug
                        </a>
                        <a 
                            href="mailto:avinashkurandale002@gmail.com" 
                            style={{ padding: '10px 15px', backgroundColor: '#3f51b5', color: 'white', textDecoration: 'none', borderRadius: '4px', display: 'flex', alignItems: 'center' }}
                        >
                            <Mail /> Contact Our Team
                        </a>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default App;
