import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import CurriculumPage from "@/pages/CurriculumPage";
import AdmissionsPage from "@/pages/AdmissionsPage";
import NewsPage from "@/pages/NewsPage";
import FacultyPage from "@/pages/FacultyPage";
import ResearchPage from "@/pages/ResearchPage";
import GalleryPage from "@/pages/GalleryPage";
import ContactPage from "@/pages/ContactPage";
import DocumentsPage from "@/pages/DocumentsPage";
import StudentServicesPage from "@/pages/StudentServicesPage";
import QualityAssurancePage from "@/pages/QualityAssurancePage";
import NotFoundPage from "@/pages/NotFoundPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/curriculum" component={CurriculumPage} />
        <Route path="/admissions" component={AdmissionsPage} />
        <Route path="/news" component={NewsPage} />
        <Route path="/faculty" component={FacultyPage} />
        <Route path="/research" component={ResearchPage} />
        <Route path="/gallery" component={GalleryPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/documents" component={DocumentsPage} />
        <Route path="/student-services" component={StudentServicesPage} />
        <Route path="/quality-assurance" component={QualityAssurancePage} />
        <Route component={NotFoundPage} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
