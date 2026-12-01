import './../../Style/Global.css';
import Layout from '../../Components/Layout/Layout';
import { useContext, useEffect } from 'react';
import { LanguageContext } from '../../Context/LanguageContext';

function Projects() {
  const { t, setPage, loading } = useContext(LanguageContext);

  useEffect(() => {
    setPage('Projects');
  }, [setPage]);

  if (loading)
    return (
      <Layout>
        <div>Loading...</div>
      </Layout>
    );

  return (
    <Layout>
      <div className="container my-5">

        <h1 className="mb-5 text-center">{t('Title')}</h1>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card project-card border-success h-100">
              <div className="card-body">
                <h5 className="card-title">Portfolio Website</h5>
                <p className="project-meta">{t('PersonalProject')}</p>
                <p className="project-meta">Feb 2025</p>

                <p className="project-description">
                  {t('PortfolioWebsite-Discription')}
                </p>

                <div className="project-links">
                  <a href="https://github.com/Dylantb26/Portfolio-Dylan" className="btn btn-sm btn-outline-primary me-2">
                    GitHub Repo
                  </a>
                </div>
                
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card project-card border-success h-100">
              <div className="card-body">
                <h5 className="card-title">Desktop Computer</h5>
                <p className="project-meta">{t('PersonalProject')}</p>
                <p className="project-meta">Oct 2025</p>

                <p className="project-description">
                  {t('DesktopComputer-Discription')}
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6" style={{ display: "none" }}>
            <div className="card project-card border-success h-100">
              <div className="card-body">
                <h5 className="card-title">Ping Pong</h5>
                <p className="project-meta"></p>
                <p className="project-meta">Dec 2026</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Projects;