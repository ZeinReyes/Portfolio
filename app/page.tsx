import { getPortfolioData } from "@/lib/api";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import ResumeContent from "@/components/ResumeContent";

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <ThemeProvider>
      <div style={{ minHeight: "100vh", backgroundColor: "var(--bg)" }}>
        <Navbar name={data.profile.name} />

        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-20 pb-16">
          <div className="flex flex-col md:flex-row gap-8 lg:gap-12">

            <div className="w-full md:w-56 lg:w-64 flex-shrink-0">
              <div className="md:sticky md:top-20">
                <Sidebar profile={data.profile} />
              </div>
            </div>

            <div
              className="hidden md:block w-px self-stretch"
              style={{ backgroundColor: "var(--border)", flexShrink: 0 }}
            />

            <div className="flex-1 min-w-0">
              <ResumeContent data={data} />
            </div>

          </div>
        </div>

      </div>
    </ThemeProvider>
  );
}
