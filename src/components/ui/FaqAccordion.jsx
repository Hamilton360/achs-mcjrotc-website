import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';
import './FaqAccordion.css';

// Accessible, single-open accordion used for FAQ lists on the Join and Contact pages.
function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  return (
    <div className="faq-accordion">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        return (
          <Reveal as="div" key={item.id} className="faq-item" delay={index * 50}>
            <h3>
              <button
                type="button"
                className="faq-item__trigger"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                {item.question}
                <ChevronDown aria-hidden="true" className="faq-item__chevron" />
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              className="faq-item__panel"
              hidden={!isOpen}
            >
              <p>{item.answer}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export default FaqAccordion;
