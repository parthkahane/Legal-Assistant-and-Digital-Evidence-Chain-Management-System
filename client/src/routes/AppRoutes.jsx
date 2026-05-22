import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Public pages
import LandingPage from '../pages/public/LandingPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import ServicesPage from '../pages/public/ServicesPage';
import RoleSelectionPage from '../pages/public/RoleSelectionPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import ForgotPasswordPage from '../pages/public/ForgotPasswordPage';
import NotFoundPage from '../pages/public/NotFoundPage';

// Judge pages
import JudgeDashboard from '../pages/judge/JudgeDashboard';
import AllCases from '../pages/judge/AllCases';
import HearingScheduler from '../pages/judge/HearingScheduler';
import EvidenceViewer from '../pages/judge/EvidenceViewer';
import FIRReports from '../pages/judge/FIRReports';
import JudgmentUpload from '../pages/judge/JudgmentUpload';
import JudgeNotifications from '../pages/judge/JudgeNotifications';
import JudgeProfile from '../pages/judge/JudgeProfile';

// Lawyer pages
import LawyerDashboard from '../pages/lawyer/LawyerDashboard';
import FileNewCase from '../pages/lawyer/FileNewCase';
import MyCases from '../pages/lawyer/MyCases';
import UploadDocuments from '../pages/lawyer/UploadDocuments';
import HearingCalendar from '../pages/lawyer/HearingCalendar';
import DownloadJudgments from '../pages/lawyer/DownloadJudgments';
import LawyerNotifications from '../pages/lawyer/LawyerNotifications';
import ClientManagement from '../pages/lawyer/ClientManagement';

// Police pages
import PoliceDashboard from '../pages/police/PoliceDashboard';
import FIRUpload from '../pages/police/FIRUpload';
import InvestigationReports from '../pages/police/InvestigationReports';
import EvidenceUpload from '../pages/police/EvidenceUpload';
import AssignedCases from '../pages/police/AssignedCases';
import InvestigationStatus from '../pages/police/InvestigationStatus';
import PoliceNotifications from '../pages/police/PoliceNotifications';

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route element={<PublicLayout />}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/select-role" element={<RoleSelectionPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    </Route>

    {/* Judge */}
    <Route element={<ProtectedRoute roles={['judge']}><DashboardLayout /></ProtectedRoute>}>
      <Route path="/judge/dashboard" element={<JudgeDashboard />} />
      <Route path="/judge/cases" element={<AllCases />} />
      <Route path="/judge/hearings" element={<HearingScheduler />} />
      <Route path="/judge/evidence" element={<EvidenceViewer />} />
      <Route path="/judge/fir-reports" element={<FIRReports />} />
      <Route path="/judge/judgments" element={<JudgmentUpload />} />
      <Route path="/judge/notifications" element={<JudgeNotifications />} />
      <Route path="/judge/profile" element={<JudgeProfile />} />
    </Route>

    {/* Lawyer */}
    <Route element={<ProtectedRoute roles={['lawyer']}><DashboardLayout /></ProtectedRoute>}>
      <Route path="/lawyer/dashboard" element={<LawyerDashboard />} />
      <Route path="/lawyer/file-case" element={<FileNewCase />} />
      <Route path="/lawyer/cases" element={<MyCases />} />
      <Route path="/lawyer/documents" element={<UploadDocuments />} />
      <Route path="/lawyer/calendar" element={<HearingCalendar />} />
      <Route path="/lawyer/judgments" element={<DownloadJudgments />} />
      <Route path="/lawyer/notifications" element={<LawyerNotifications />} />
      <Route path="/lawyer/clients" element={<ClientManagement />} />
    </Route>

    {/* Police */}
    <Route element={<ProtectedRoute roles={['police']}><DashboardLayout /></ProtectedRoute>}>
      <Route path="/police/dashboard" element={<PoliceDashboard />} />
      <Route path="/police/fir-upload" element={<FIRUpload />} />
      <Route path="/police/investigations" element={<InvestigationReports />} />
      <Route path="/police/evidence" element={<EvidenceUpload />} />
      <Route path="/police/cases" element={<AssignedCases />} />
      <Route path="/police/status" element={<InvestigationStatus />} />
      <Route path="/police/notifications" element={<PoliceNotifications />} />
    </Route>

    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default AppRoutes;
