import { ShieldCheck, FileText, BarChart3, Award, Compass, Briefcase } from 'lucide-react';

interface SignedOutLandingProps {
  onSignIn: () => void;
  isSigningIn: boolean;
  notice: string | null;
}

export function SignedOutLanding({ onSignIn, isSigningIn, notice }: SignedOutLandingProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent whitespace-nowrap shrink-0">
            StudentID Studio
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#identity" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Identity
            </a>
            <a href="#skills" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Skills
            </a>
            <a href="#career" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Career AI
            </a>
            <a href="#workspace" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Workspace
            </a>
          </nav>
          <button
            type="button"
            onClick={onSignIn}
            disabled={isSigningIn}
            className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {isSigningIn ? 'Signing in...' : 'Sign In'}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-indigo-600 mb-3">
              Smart Student Profile Dashboard
            </p>
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight mb-5 text-balance">
              A Complete Digital Identity for Every Student
            </h1>
            <p className="text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              Sign in with your Gmail or Google account to unify your academic record, skill mastery, learning hours, verified projects, AI career guidance, mock interviews, and exportable Google Docs, Sheets, and Slides in one secure workspace.
            </p>

            {notice && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900"
              >
                {notice}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                type="button"
                onClick={onSignIn}
                disabled={isSigningIn}
                className="gsi-material-button"
              >
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      style={{ display: 'block' }}
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents">
                    {isSigningIn ? 'Connecting your Google account...' : 'Sign in with Google'}
                  </span>
                </div>
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Private cloud profile · Gmail authentication</span>
              </div>
            </div>

            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span>Includes Google Docs resume export</span>
              <span aria-hidden="true">·</span>
              <span>Google Sheets learning tracker</span>
              <span aria-hidden="true">·</span>
              <span>Google Slides portfolio deck</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col">
              <div className="relative h-64 lg:h-72 bg-gradient-to-br from-blue-600 to-violet-700">
                <img
                  src="/src/assets/images/student_hero_banner_1797416576136.jpg"
                  alt="Modern university collaborative engineering studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs font-medium text-blue-200 mb-1">Unified Student Workspace</p>
                  <p className="text-lg font-bold leading-snug">
                    Track Academics, Skills, Projects & Career Readiness
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <BarChart3 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                    <span>Interactive skill charts, semester GPA trends, and peer progress benchmarks.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Compass className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                    <span>AI Career Mentor, live internship search grounding, and domain mock interviews.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-violet-600 mt-0.5 shrink-0" />
                    <span>ATS Resume Builder, transcript PDF analysis, and QR digital student card.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="identity" className="mt-16 pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div id="skills" className="bg-white border border-slate-200 rounded-2xl p-6">
            <BarChart3 className="w-6 h-6 text-blue-600 mb-3" />
            <h2 className="text-base font-bold text-slate-900 mb-1.5">Skills & Learning</h2>
            <p className="text-sm text-slate-600">
              Track technical and soft skill growth, course hours, and sync directly to Google Sheets.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <Award className="w-6 h-6 text-indigo-600 mb-3" />
            <h2 className="text-base font-bold text-slate-900 mb-1.5">Verified Portfolio</h2>
            <p className="text-sm text-slate-600">
              Showcase projects and certificates, analyze documents, and export pitch decks to Google Slides.
            </p>
          </div>
          <div id="career" className="bg-white border border-slate-200 rounded-2xl p-6">
            <Briefcase className="w-6 h-6 text-violet-600 mb-3" />
            <h2 className="text-base font-bold text-slate-900 mb-1.5">AI Career & Interviews</h2>
            <p className="text-sm text-slate-600">
              Practice domain mock interviews, match live internships, and plan your learning roadmap.
            </p>
          </div>
          <div id="workspace" className="bg-white border border-slate-200 rounded-2xl p-6">
            <FileText className="w-6 h-6 text-blue-600 mb-3" />
            <h2 className="text-base font-bold text-slate-900 mb-1.5">Resume & QR Card</h2>
            <p className="text-sm text-slate-600">
              Generate an ATS-ready resume in Google Docs and share your scannable QR student profile.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
