const { useState, useEffect } = React;

// Icon components
const ChevronRight = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
);

const ArrowLeft = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
);

const Search = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const Download = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
);

const Upload = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="16 16 12 12 8 16"></polyline>
        <line x1="12" y1="12" x2="12" y2="21"></line>
        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path>
    </svg>
);

const Menu = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
);

const X = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const LogOut = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M10 3H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h4"></path>
        <polyline points="17 16 21 12 17 8"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
);

const Eye = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const EyeOff = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
);

const Trash = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        <line x1="10" y1="11" x2="10" y2="17"></line>
        <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
);

function QuestionPaperPortal() {
    const [currentScreen, setCurrentScreen] = useState('departments');
    const [selectedDept, setSelectedDept] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [selectedSem, setSelectedSem] = useState(null);
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [adminMode, setAdminMode] = useState(false);
    const [adminAuthenticated, setAdminAuthenticated] = useState(false);
    const [adminPassword, setAdminPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [recentUploads, setRecentUploads] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [uploadFormData, setUploadFormData] = useState({
        department: 'Engineering',
        course: 'B.Tech CSE',
        semester: '6',
        subject: 'Computer Networks',
        year: new Date().getFullYear().toString(),
        file: null,
        fileName: ''
    });

    const ADMIN_PASSWORD = 'valorant@2925';

    // Mock data
    const departments = [
        { id: 1, name: 'Engineering', code: 'ENG', status: 'active' },
        { id: 2, name: 'Management', code: 'MGMT', status: 'coming-soon' },
        { id: 3, name: 'Science', code: 'SCI', status: 'coming-soon' },
    ];

    const courses = {
        ENG: [
            { id: 1, name: 'B.Tech Computer Science', code: 'CSE', papers: 24 },
            { id: 2, name: 'B.Tech Electronics', code: 'ECE', papers: 18 },
            { id: 3, name: 'B.Tech Mechanical', code: 'MECH', papers: 12 },
        ],
    };

    const subjects = {
        CSE: {
            6: [
                { id: 1, name: 'Computer Networks', code: 'CS306', papers: 3 },
                { id: 2, name: 'Operating Systems', code: 'CS307', papers: 3 },
                { id: 3, name: 'Database Management', code: 'CS308', papers: 3 },
                { id: 4, name: 'Web Technologies', code: 'CS309', papers: 2 },
                { id: 5, name: 'Data Structures', code: 'CS310', papers: 4 },
            ],
        },
    };

    const papers = {
        'CS306': [
            { id: 1, year: 2024, examType: 'End Semester', size: '2.4 MB', uploadDate: 'Oct 2024' },
            { id: 2, year: 2023, examType: 'End Semester', size: '2.1 MB', uploadDate: 'Oct 2023' },
            { id: 3, year: 2022, examType: 'End Semester', size: '1.9 MB', uploadDate: 'Oct 2022' },
        ],
        'CS307': [
            { id: 1, year: 2024, examType: 'End Semester', size: '2.8 MB', uploadDate: 'Oct 2024' },
            { id: 2, year: 2023, examType: 'End Semester', size: '2.3 MB', uploadDate: 'Oct 2023' },
        ],
    };

    // Navigation helpers
    const getBreadcrumbStructure = () => {
        const parts = [];
        if (selectedDept) parts.push({ label: selectedDept, stage: 'departments' });
        if (selectedCourse) parts.push({ label: selectedCourse, stage: 'courses' });
        if (selectedSem) parts.push({ label: `Sem ${selectedSem}`, stage: 'semesters' });
        if (selectedSubject) parts.push({ label: selectedSubject, stage: 'subjects' });
        return parts;
    };

    const navigateToBreadcrumb = (stage) => {
        switch (stage) {
            case 'departments':
                setSelectedDept(null);
                setSelectedCourse(null);
                setSelectedSem(null);
                setSelectedSubject(null);
                setCurrentScreen('departments');
                break;
            case 'courses':
                setSelectedCourse(null);
                setSelectedSem(null);
                setSelectedSubject(null);
                setCurrentScreen('courses');
                break;
            case 'semesters':
                setSelectedSem(null);
                setSelectedSubject(null);
                setCurrentScreen('semesters');
                break;
            case 'subjects':
                setSelectedSubject(null);
                setCurrentScreen('subjects');
                break;
            default:
                break;
        }
    };

    const handleBack = () => {
        if (selectedSubject) {
            setSelectedSubject(null);
            setCurrentScreen('subjects');
        } else if (selectedSem) {
            setSelectedSem(null);
            setCurrentScreen('semesters');
        } else if (selectedCourse) {
            setSelectedCourse(null);
            setCurrentScreen('courses');
        } else if (selectedDept) {
            setSelectedDept(null);
            setCurrentScreen('departments');
        } else {
            setCurrentScreen('departments');
        }
    };

    const handleHome = () => {
        setCurrentScreen('departments');
        setSelectedDept(null);
        setSelectedCourse(null);
        setSelectedSem(null);
        setSelectedSubject(null);
        setAdminMode(false);
        setAdminAuthenticated(false);
        setSearchQuery('');
    };

    const handleAdminAccess = () => {
        if (!adminMode) {
            setAdminMode(true);
            setAdminAuthenticated(false);
            setAdminPassword('');
            setPasswordError('');
        } else {
            setAdminMode(false);
            setAdminAuthenticated(false);
            setAdminPassword('');
            setPasswordError('');
        }
    };

    const verifyAdminPassword = () => {
        if (adminPassword === ADMIN_PASSWORD) {
            setAdminAuthenticated(true);
            setPasswordError('');
            setAdminPassword('');
        } else {
            setPasswordError('Incorrect password. Please try again.');
            setAdminPassword('');
        }
    };

    const handleUpload = () => {
        if (!uploadFormData.fileName) {
            alert('Please select a file to upload');
            return;
        }

        const now = new Date();
        const uploadTime = now.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        // Calculate mock file size
        const mockSize = (Math.random() * 3 + 2).toFixed(1) + ' MB';

        const newUpload = {
            id: Date.now(),
            department: uploadFormData.department,
            course: uploadFormData.course,
            semester: uploadFormData.semester,
            subject: uploadFormData.subject,
            year: uploadFormData.year,
            fileName: uploadFormData.fileName,
            size: mockSize,
            uploadTime: uploadTime
        };

        setRecentUploads([newUpload, ...recentUploads]);
        setSuccessMessage('Paper uploaded successfully!');
        
        // Reset form
        setUploadFormData({
            department: 'Engineering',
            course: 'B.Tech CSE',
            semester: '6',
            subject: 'Computer Networks',
            year: new Date().getFullYear().toString(),
            file: null,
            fileName: ''
        });

        setTimeout(() => setSuccessMessage(''), 3000);
    };

    const handleDeleteUpload = (id) => {
        setRecentUploads(recentUploads.filter(upload => upload.id !== id));
    };

    // Screen Components
    const PasswordModal = () => (
        <div className="password-overlay">
            <div className="password-modal">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Admin Access Required</h3>
                <p className="text-gray-600 mb-4">Enter the admin password to proceed</p>
                
                <div className="password-input-group mb-4">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={adminPassword}
                        onChange={(e) => {
                            setAdminPassword(e.target.value);
                            setPasswordError('');
                        }}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') verifyAdminPassword();
                        }}
                        placeholder="Enter password"
                        className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none pr-10 smooth-transition"
                        autoFocus
                    />
                    <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="password-toggle-btn"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>

                {passwordError && (
                    <p className="text-red-500 text-sm mb-4 font-semibold">{passwordError}</p>
                )}

                <div className="flex gap-3">
                    <button
                        onClick={verifyAdminPassword}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 smooth-transition"
                    >
                        Unlock
                    </button>
                    <button
                        onClick={handleAdminAccess}
                        className="flex-1 bg-gray-300 text-gray-800 font-bold py-2 rounded-lg hover:bg-gray-400 smooth-transition"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );

    const DepartmentScreen = () => (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3">
                    Question Paper Portal
                </h1>
                <p className="text-gray-600 text-lg">Your gateway to exam preparation</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {departments.map(dept => (
                    <button
                        key={dept.id}
                        onClick={() => {
                            if (dept.status === 'active') {
                                setSelectedDept(dept.name);
                                setCurrentScreen('courses');
                            }
                        }}
                        className={`group relative p-8 rounded-2xl transition-all duration-300 smooth-transition hover-lift ${
                            dept.status === 'active'
                                ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 cursor-pointer'
                                : 'bg-gray-100 border-2 border-gray-300 opacity-60 cursor-not-allowed'
                        }`}
                    >
                        <div className="text-center">
                            <div className="text-5xl mb-4">
                                {dept.code === 'ENG' && '🏢'}
                                {dept.code === 'MGMT' && '📊'}
                                {dept.code === 'SCI' && '🔬'}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">{dept.name}</h3>
                            <p className="text-sm text-gray-600 mb-4">{dept.code}</p>
                            {dept.status === 'active' ? (
                                <div className="flex items-center justify-center text-blue-600 font-semibold">
                                    Select <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            ) : (
                                <span className="inline-block bg-yellow-200 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
                                    Coming Soon
                                </span>
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );

    const CourseScreen = () => {
        const courseList = courses[selectedDept?.substring(0, 3).toUpperCase()] || [];
        
        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-3xl font-bold text-gray-800">Select Your Course</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {courseList.map(course => (
                        <button
                            key={course.id}
                            onClick={() => {
                                setSelectedCourse(course.name);
                                setCurrentScreen('semesters');
                            }}
                            className="group p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 border-2 border-indigo-300 rounded-xl hover:shadow-lg smooth-transition hover-lift transition-all duration-300 text-left"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{course.name}</h3>
                                    <p className="text-sm text-gray-600">Code: {course.code}</p>
                                </div>
                                <span className="bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {course.papers} papers
                                </span>
                            </div>
                            <div className="flex items-center text-indigo-600 font-semibold group-hover:translate-x-2 transition-transform">
                                Continue <ChevronRight size={18} className="ml-2" />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    const SemesterScreen = () => (
        <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-gray-800">Select Your Semester</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <button
                        key={sem}
                        onClick={() => {
                            setSelectedSem(sem);
                            setCurrentScreen('subjects');
                        }}
                        className={`p-6 rounded-xl font-bold text-xl transition-all duration-300 smooth-transition hover-lift ${
                            sem === 6
                                ? 'bg-gradient-to-br from-green-400 to-green-600 text-white border-2 border-green-700 ring-4 ring-green-300'
                                : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800 border-2 border-gray-300 hover:shadow-lg'
                        }`}
                    >
                        Sem {sem}
                    </button>
                ))}
            </div>
        </div>
    );

    const SubjectScreen = () => {
        const courseCode = selectedCourse?.split(' ').pop().toUpperCase() || 'CSE';
        const subjectList = subjects[courseCode]?.[selectedSem] || [];
        const filtered = subjectList.filter(s => 
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.code.toLowerCase().includes(searchQuery.toLowerCase())
        );

        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-3xl font-bold text-gray-800">Select Your Subject</h2>
                
                <div className="relative">
                    <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by subject name or code..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all smooth-transition"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filtered.map(subject => (
                        <button
                            key={subject.id}
                            onClick={() => {
                                setSelectedSubject(subject.name);
                                setCurrentScreen('papers');
                            }}
                            className="group p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-xl smooth-transition hover-lift transition-all duration-300 text-left"
                        >
                            <div className="mb-4">
                                <h3 className="text-lg font-bold text-gray-800 mb-1">{subject.name}</h3>
                                <p className="text-sm text-gray-600">Code: {subject.code}</p>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {subject.papers} papers
                                </span>
                                <ChevronRight className="text-purple-600 group-hover:translate-x-2 transition-transform" size={20} />
                            </div>
                        </button>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No subjects found matching your search</p>
                    </div>
                )}
            </div>
        );
    };

    const PapersScreen = () => {
        const courseCode = selectedCourse?.split(' ').pop().toUpperCase() || 'CSE';
        const subject = subjects[courseCode]?.[selectedSem]?.find(s => s.name === selectedSubject);
        const paperList = papers[subject?.code] || [];

        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        {selectedSubject}
                    </h2>
                    <p className="text-gray-600">Code: {subject?.code}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {paperList.map((paper, idx) => (
                        <div
                            key={idx}
                            className="group p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-300 rounded-xl smooth-transition hover-lift transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-3xl font-bold text-orange-600 mb-1">{paper.year}</h3>
                                    <p className="text-sm text-gray-600">{paper.examType}</p>
                                </div>
                                <span className="text-2xl">📄</span>
                            </div>

                            <div className="space-y-3 mb-5 text-sm text-gray-700">
                                <div className="flex justify-between">
                                    <span>File Size:</span>
                                    <span className="font-semibold">{paper.size}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Uploaded:</span>
                                    <span className="font-semibold">{paper.uploadDate}</span>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    alert(`Downloading ${selectedSubject} - ${paper.year} paper`);
                                }}
                                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-3 rounded-lg hover:from-orange-600 hover:to-orange-700 smooth-transition flex items-center justify-center gap-2 group-hover:shadow-lg"
                            >
                                <Download size={20} />
                                Download PDF
                            </button>
                        </div>
                    ))}
                </div>

                {paperList.length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-xl">
                        <p className="text-gray-500 text-lg">No papers available for this subject yet</p>
                    </div>
                )}
            </div>
        );
    };

    const AdminScreen = () => (
        <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-gray-800">Admin Panel</h2>
            
            {successMessage && (
                <div className="success-message p-4 bg-green-100 border-2 border-green-400 text-green-700 rounded-lg font-semibold">
                    ✓ {successMessage}
                </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Upload Form */}
                <div className="p-8 bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-xl">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Upload Question Paper</h3>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                            <select 
                                value={uploadFormData.department}
                                onChange={(e) => setUploadFormData({...uploadFormData, department: e.target.value})}
                                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none smooth-transition"
                            >
                                <option>Engineering</option>
                                <option>Management</option>
                                <option>Science</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Course</label>
                            <select 
                                value={uploadFormData.course}
                                onChange={(e) => setUploadFormData({...uploadFormData, course: e.target.value})}
                                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none smooth-transition"
                            >
                                <option>B.Tech CSE</option>
                                <option>B.Tech ECE</option>
                                <option>B.Tech Mechanical</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Semester</label>
                                <select 
                                    value={uploadFormData.semester}
                                    onChange={(e) => setUploadFormData({...uploadFormData, semester: e.target.value})}
                                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none smooth-transition"
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
                                <input 
                                    type="number" 
                                    value={uploadFormData.year}
                                    onChange={(e) => setUploadFormData({...uploadFormData, year: e.target.value})}
                                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none smooth-transition" 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                            <select 
                                value={uploadFormData.subject}
                                onChange={(e) => setUploadFormData({...uploadFormData, subject: e.target.value})}
                                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none smooth-transition"
                            >
                                <option>Computer Networks</option>
                                <option>Operating Systems</option>
                                <option>Database Management</option>
                                <option>Web Technologies</option>
                                <option>Data Structures</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">PDF File</label>
                            <label className="file-upload-zone">
                                <Upload className="mx-auto text-green-600 mb-2" size={32} />
                                <p className="text-sm text-gray-700">Click to upload or drag and drop</p>
                                <p className="text-xs text-gray-500">PDF up to 20MB</p>
                                <input 
                                    type="file" 
                                    accept=".pdf"
                                    onChange={(e) => {
                                        if (e.target.files[0]) {
                                            setUploadFormData({
                                                ...uploadFormData, 
                                                file: e.target.files[0],
                                                fileName: e.target.files[0].name
                                            });
                                        }
                                    }}
                                    style={{display: 'none'}}
                                />
                            </label>
                            {uploadFormData.fileName && (
                                <p className="text-sm text-green-700 mt-2 font-semibold">✓ {uploadFormData.fileName}</p>
                            )}
                        </div>

                        <button 
                            onClick={handleUpload}
                            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-3 rounded-lg hover:from-green-600 hover:to-green-700 smooth-transition flex items-center justify-center gap-2"
                        >
                            <Upload size={20} />
                            Upload Paper
                        </button>
                    </div>
                </div>

                {/* Recent Uploads */}
                <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Recent Uploads</h3>
                    
                    {recentUploads.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                            <p className="text-sm">No uploads yet. Upload a paper to see it here.</p>
                        </div>
                    ) : (
                        <div className="uploads-list space-y-3">
                            {recentUploads.map((upload) => (
                                <div key={upload.id} className="upload-item flex justify-between items-start p-3 bg-white rounded-lg border border-blue-200">
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-800">{upload.subject}</p>
                                        <p className="text-xs text-gray-600 mt-1">
                                            {upload.department} • {upload.course} • Sem {upload.semester}
                                        </p>
                                        <p className="text-xs text-gray-600">
                                            {upload.year} • {upload.size}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">{upload.uploadTime}</p>
                                    </div>
                                    <button 
                                        onClick={() => handleDeleteUpload(upload.id)}
                                        className="delete-btn p-2 rounded ml-2 flex-shrink-0"
                                    >
                                        <Trash size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    const currentContent = () => {
        if (adminMode && !adminAuthenticated) return <PasswordModal />;
        if (adminMode && adminAuthenticated) return <AdminScreen />;
        
        switch (currentScreen) {
            case 'departments':
                return <DepartmentScreen />;
            case 'courses':
                return <CourseScreen />;
            case 'semesters':
                return <SemesterScreen />;
            case 'subjects':
                return <SubjectScreen />;
            case 'papers':
                return <PapersScreen />;
            default:
                return <DepartmentScreen />;
        }
    };

    const breadcrumbStructure = getBreadcrumbStructure();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
            {/* Header */}
            <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white shadow-lg sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <button
                            onClick={handleHome}
                            className="text-2xl font-bold hover:opacity-80 smooth-transition"
                        >
                            📚 QPPortal
                        </button>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-6">
                            {(currentScreen !== 'departments' || selectedDept) && (
                                <button
                                    onClick={handleBack}
                                    className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg smooth-transition"
                                >
                                    <ArrowLeft size={18} />
                                    Back
                                </button>
                            )}

                            <button
                                onClick={handleAdminAccess}
                                className={`px-4 py-2 rounded-lg font-semibold smooth-transition ${
                                    adminMode && adminAuthenticated
                                        ? 'bg-red-500 hover:bg-red-600'
                                        : 'bg-white bg-opacity-20 hover:bg-opacity-30'
                                }`}
                            >
                                {adminMode && adminAuthenticated ? (
                                    <span className="icon-button">
                                        <LogOut size={18} />
                                        Exit Admin
                                    </span>
                                ) : (
                                    'Admin'
                                )}
                            </button>
                        </nav>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {mobileMenuOpen && (
                        <div className="md:hidden pb-4 space-y-3 animate-in fade-in duration-300">
                            {(currentScreen !== 'departments' || selectedDept) && (
                                <button
                                    onClick={() => {
                                        handleBack();
                                        setMobileMenuOpen(false);
                                    }}
                                    className="w-full flex items-center justify-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg smooth-transition"
                                >
                                    <ArrowLeft size={18} />
                                    Back
                                </button>
                            )}

                            <button
                                onClick={() => {
                                    handleAdminAccess();
                                    setMobileMenuOpen(false);
                                }}
                                className={`w-full px-4 py-2 rounded-lg font-semibold smooth-transition ${
                                    adminMode && adminAuthenticated
                                        ? 'bg-red-500 hover:bg-red-600'
                                        : 'bg-white bg-opacity-20 hover:bg-opacity-30'
                                }`}
                            >
                                {adminMode && adminAuthenticated ? (
                                    <span className="icon-button">
                                        <LogOut size={18} />
                                        Exit Admin
                                    </span>
                                ) : (
                                    'Admin'
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </header>

            {/* Breadcrumb Navigation */}
            {breadcrumbStructure.length > 0 && (
                <div className="glass-effect border-b border-gray-200 sticky top-20 z-40">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                        <nav className="flex items-center gap-2 overflow-x-auto pb-2">
                            <button
                                onClick={handleHome}
                                className="breadcrumb-item text-blue-600 font-semibold whitespace-nowrap"
                            >
                                Home
                            </button>
                            {breadcrumbStructure.map((part, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                    <ChevronRight className="text-gray-400 flex-shrink-0" size={18} />
                                    <button
                                        onClick={() => navigateToBreadcrumb(part.stage)}
                                        className={`breadcrumb-item font-medium whitespace-nowrap ${
                                            idx === breadcrumbStructure.length - 1 ? 'active' : ''
                                        }`}
                                    >
                                        {part.label}
                                    </button>
                                </div>
                            ))}
                        </nav>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {currentContent()}
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-gray-300 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div>
                            <h3 className="text-white font-bold text-lg mb-4">📚 QPPortal</h3>
                            <p className="text-sm">Your gateway to exam preparation. Find, download, and practice with past question papers.</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white smooth-transition">Engineering</a></li>
                                <li><a href="#" className="hover:text-white smooth-transition">Management</a></li>
                                <li><a href="#" className="hover:text-white smooth-transition">Help Center</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Support</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white smooth-transition">Contact Us</a></li>
                                <li><a href="#" className="hover:text-white smooth-transition">Report Issue</a></li>
                                <li><a href="#" className="hover:text-white smooth-transition">Contribute Papers</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 pt-8 text-sm text-center">
                        <p>&copy; 2024 Question Paper Portal. Built with ❤️ for students.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<QuestionPaperPortal />);
