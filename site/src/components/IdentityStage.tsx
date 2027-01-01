import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function IdentityStage() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <section
      id="about-stage"
      className="w-full scroll-mt-20 border-t border-[var(--rule)] px-5 py-[89px] sm:px-8 lg:py-[144px]"
    >
      <div className="golden-split mx-auto max-w-[1400px] items-start">
        {/* Left (38.2%): Clean studio portrait with crisp architectural ratio */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[var(--radius-card)] bg-[var(--bg-elev)]"
        >
          <img
            src={PROFILE.portrait}
            alt={PROFILE.name}
            loading="lazy"
            className="block aspect-[4/5] w-full object-cover object-top"
          />
        </motion.div>

        {/* Right (61.8%): Disciplined typography + 4 hairline capability rows */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between lg:pt-2"
        >
          <div>
            <p className="font-mono-tabular m-0 text-[11.5px] uppercase tracking-[0.14em] text-[var(--text-3)]">
              {t.identity.eyebrow}
            </p>

            <h2 className="mt-[21px] mb-0 max-w-[18ch] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--text)]">
              {t.identity.heading}
            </h2>

            <p className="mt-[21px] mb-0 max-w-[54ch] text-[16px] leading-[1.68] text-[var(--text-2)]">
              {t.identity.statement}
            </p>
          </div>

          <dl className="mt-[55px] mb-0 grid grid-cols-1 gap-x-[34px] sm:grid-cols-2">
            {t.identity.disciplines.map((item) => (
              <div
                key={item.title}
                className="border-t border-[var(--rule)] py-[21px]"
              >
                <dt className="text-[15px] font-medium tracking-[-0.015em] text-[var(--text)]">
                  {item.title}
                </dt>
                <dd className="m-0 mt-1.5 text-[13.5px] leading-[1.55] text-[var(--text-2)]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
