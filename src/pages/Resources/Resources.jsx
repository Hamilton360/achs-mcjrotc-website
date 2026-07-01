import { Download, FileText } from 'lucide-react';
import PageBanner from '../../components/layout/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import Reveal from '../../components/ui/Reveal';
import CTASection from '../../components/ui/CTASection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { resourceCategories } from '../../data/resources';
import { iconMap } from '../../utils/iconMap';
import './Resources.css';

function Resources() {
  useDocumentTitle('Training Resources');

  return (
    <>
      <PageBanner
        title="Training Resources"
        subtitle="Handbooks, study guides, and reference materials cadets need to succeed in and out of the classroom."
      />

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Downloads Library"
            title="Cadet Resource Center"
            subtitle="Placeholder file listings — real downloadable documents will be added here as the program's document library goes live."
          />

          <div className="resource-categories">
            {resourceCategories.map((category, index) => {
              const Icon = iconMap[category.icon] || FileText;
              return (
                <Reveal as="article" key={category.id} className="resource-category" delay={index * 70}>
                  <div className="resource-category__header">
                    <span className="resource-category__icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </div>
                  </div>
                  <ul className="resource-category__files">
                    {category.items.map((item) => (
                      <li key={item.id}>
                        <span className="resource-file">
                          <FileText aria-hidden="true" />
                          <span>
                            <span className="resource-file__name">{item.name}</span>
                            <span className="resource-file__meta">
                              {item.type} &middot; {item.size}
                            </span>
                          </span>
                        </span>
                        <button
                          type="button"
                          className="resource-file__download"
                          aria-disabled="true"
                          title="Sample placeholder — file coming soon"
                        >
                          <Download aria-hidden="true" />
                          <span className="sr-only">Download {item.name} (placeholder)</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        variant="dark"
        title="Can't Find What You're Looking For?"
        subtitle="Ask your instructor or reach out to the unit directly and we'll point you to the right resource."
        primaryLabel="Contact the Unit"
        primaryTo="/contact"
      />
    </>
  );
}

export default Resources;
