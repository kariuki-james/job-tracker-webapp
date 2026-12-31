import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 100vh;
  overflow-x: hidden;
  background:
    radial-gradient(circle at 88% 8%, var(--primary-100) 0, transparent 30rem),
    radial-gradient(circle at 4% 34%, var(--primary-50) 0, transparent 24rem),
    var(--backgroundColor);

  .landing-nav {
    height: var(--nav-height);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .nav-signin {
    display: inline-flex;
    align-items: center;
    padding: 0.45rem 0.9rem;
    border: 1px solid var(--primary-200);
    border-radius: var(--borderRadius);
    background: var(--white);
    color: var(--primary-700);
    font-weight: 700;
    font-size: 0.9rem;
    box-shadow: var(--shadow-1);
    transition: var(--transition);
  }

  .nav-signin:hover {
    background: var(--primary-50);
    color: var(--primary-900);
    border-color: var(--primary-300);
  }

  .hero {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3.5rem;
    align-items: center;
    padding: 2.5rem 0 4.5rem;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0 0 1.25rem;
    padding: 0.35rem 0.8rem;
    border: 1px solid var(--primary-200);
    border-radius: 999px;
    background: var(--primary-100);
    color: var(--primary-700);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .eyebrow-dot {
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
    background: var(--primary-500);
  }

  h1 {
    margin: 0 0 1.25rem;
    font-size: clamp(2.5rem, 5.4vw, 4.15rem);
    line-height: 1.05;
    letter-spacing: -0.01em;
    color: var(--grey-900);
    text-transform: none;
  }

  h1 span {
    display: block;
    color: var(--primary-500);
  }

  .hero-text {
    max-width: 34rem;
    margin-bottom: 1.75rem;
    color: var(--grey-600);
    font-size: 1.08rem;
    line-height: 1.75;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.85rem;
    margin-bottom: 1.5rem;
  }

  .hero-actions .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.3rem;
    border-radius: 0.5rem;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .btn-ghost {
    background: var(--white);
    color: var(--primary-700);
    border: 1px solid var(--primary-200);
    box-shadow: var(--shadow-1);
  }

  .btn-ghost:hover {
    background: var(--primary-50);
    color: var(--primary-900);
    border-color: var(--primary-300);
    box-shadow: var(--shadow-2);
  }

  .hero-points {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem 1.25rem;
    margin: 0;
    padding: 0;
  }

  .hero-points li {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--grey-600);
    font-size: 0.88rem;
  }

  .hero-points li::before {
    content: '';
    width: 0.4rem;
    height: 0.4rem;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--primary-500);
  }

  /* product preview */
  .hero-visual {
    position: relative;
    display: flex;
    justify-content: center;
    padding: 1rem 1rem 7.75rem;
  }

  .visual-glow {
    position: absolute;
    z-index: 0;
    width: min(26rem, 82%);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--primary-100);
    opacity: 0.75;
    filter: blur(2px);
  }

  .preview-card {
    position: relative;
    z-index: 1;
    width: min(100%, 430px);
    padding: 1.15rem;
    border: 1px solid var(--primary-100);
    border-radius: 0.8rem;
    background: var(--white);
    box-shadow: var(--shadow-4);
    transform: rotate(-1deg);
  }

  .preview-head {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    margin-bottom: 1rem;
  }

  .window-dots {
    display: flex;
    gap: 0.25rem;
  }

  .window-dots span {
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
    background: var(--grey-200);
  }

  .window-dots span:first-child {
    background: var(--primary-400);
  }

  .preview-title {
    margin-right: auto;
    color: var(--grey-900);
    font-family: var(--headingFont);
    font-weight: 700;
    font-size: 0.95rem;
    letter-spacing: 0.03em;
  }

  .preview-chip {
    padding: 0.2rem 0.5rem;
    border-radius: var(--borderRadius);
    background: var(--grey-50);
    color: var(--grey-600);
    font-size: 0.7rem;
    font-weight: 700;
  }

  .preview-list {
    display: grid;
    gap: 0.65rem;
  }

  .job-row {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.7rem;
    border: 1px solid var(--grey-100);
    border-radius: 0.55rem;
    background: var(--white);
    box-shadow: var(--shadow-1);
  }

  .job-avatar {
    display: grid;
    place-items: center;
    width: 2.35rem;
    height: 2.35rem;
    flex-shrink: 0;
    border-radius: 0.5rem;
    background: var(--primary-100);
    color: var(--primary-700);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  .job-avatar.tone-two {
    background: var(--primary-50);
    color: var(--primary-600);
  }

  .job-avatar.tone-three {
    background: var(--primary-200);
    color: var(--primary-900);
  }

  .job-info {
    min-width: 0;
    flex: 1;
  }

  .job-info strong {
    display: block;
    overflow: hidden;
    color: var(--grey-900);
    font-size: 0.82rem;
    line-height: 1.35;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .job-info span {
    display: block;
    overflow: hidden;
    color: var(--grey-500);
    font-size: 0.7rem;
    line-height: 1.45;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .job-status {
    flex-shrink: 0;
    padding: 0.22rem 0.5rem;
    border-radius: 999px;
    font-size: 0.65rem;
    font-weight: 700;
  }

  .job-status.interview {
    background: var(--primary-100);
    color: var(--primary-700);
  }

  .job-status.applied {
    background: var(--grey-100);
    color: var(--grey-700);
  }

  .job-status.offer {
    background: var(--primary-500);
    color: var(--white);
  }

  .floating-card {
    position: absolute;
    z-index: 2;
    border: 1px solid var(--primary-100);
    border-radius: 0.65rem;
    background: var(--white);
    box-shadow: var(--shadow-3);
  }

  .stats-card {
    left: 0.25rem;
    bottom: 0;
    display: grid;
    padding: 0.85rem 1rem;
    width: 10.5rem;
  }

  .floating-label {
    color: var(--grey-500);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .stats-card strong {
    color: var(--grey-900);
    font-family: var(--headingFont);
    font-size: 1.8rem;
    line-height: 1.15;
  }

  .floating-sub {
    color: var(--grey-500);
    font-size: 0.7rem;
  }

  .mini-bars {
    display: flex;
    align-items: flex-end;
    gap: 0.22rem;
    height: 1.9rem;
    margin-top: 0.55rem;
  }

  .mini-bars span {
    flex: 1;
    border-radius: 999px;
    background: var(--primary-200);
  }

  .mini-bars span:nth-child(1) {
    height: 35%;
  }

  .mini-bars span:nth-child(2) {
    height: 55%;
    background: var(--primary-300);
  }

  .mini-bars span:nth-child(3) {
    height: 45%;
  }

  .mini-bars span:nth-child(4) {
    height: 75%;
    background: var(--primary-400);
  }

  .mini-bars span:nth-child(5) {
    height: 62%;
    background: var(--primary-500);
  }

  .mini-bars span:nth-child(6) {
    height: 100%;
    background: var(--primary-700);
  }

  .offer-card {
    top: 0.75rem;
    right: 0;
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.7rem 0.85rem;
  }

  .offer-icon {
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--primary-500);
    color: var(--white);
    font-size: 0.85rem;
  }

  .offer-card strong {
    display: block;
    color: var(--grey-900);
    font-size: 0.78rem;
    line-height: 1.3;
  }

  .offer-card span:not(.offer-icon) {
    display: block;
    color: var(--grey-500);
    font-size: 0.68rem;
  }

  /* features */
  .features {
    padding: 1.5rem 0 4.5rem;
  }

  .features-head {
    max-width: 36rem;
    margin: 0 auto 2.5rem;
    text-align: center;
  }

  .features-head .eyebrow {
    margin-bottom: 0.85rem;
  }

  .features-head h2 {
    margin: 0;
    color: var(--grey-900);
    font-size: clamp(1.9rem, 3.2vw, 2.5rem);
    line-height: 1.2;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .feature-card {
    padding: 1.5rem;
    border: 1px solid var(--grey-100);
    border-radius: 0.75rem;
    background: var(--white);
    box-shadow: var(--shadow-1);
    transition: var(--transition);
  }

  .feature-card:hover {
    transform: translateY(-3px);
    border-color: var(--primary-200);
    box-shadow: var(--shadow-3);
  }

  .feature-icon {
    display: grid;
    place-items: center;
    width: 2.8rem;
    height: 2.8rem;
    margin-bottom: 0.95rem;
    border-radius: 0.6rem;
    background: var(--primary-100);
    color: var(--primary-600);
    font-size: 1.25rem;
  }

  .feature-card h3 {
    margin: 0 0 0.45rem;
    color: var(--grey-900);
    font-size: 1.15rem;
  }

  .feature-card p {
    margin: 0;
    color: var(--grey-600);
    font-size: 0.92rem;
    line-height: 1.65;
  }

  .landing-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 1.4rem 0 2.25rem;
    border-top: 1px solid var(--grey-200);
    color: var(--grey-500);
    font-size: 0.82rem;
  }

  .landing-footer strong {
    color: var(--primary-700);
    font-family: var(--headingFont);
    font-size: 0.95rem;
    letter-spacing: 0.03em;
  }

  .footer-note {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .footer-note svg {
    color: var(--primary-500);
  }

  .nav-signin:focus-visible,
  .hero-actions .btn:focus-visible {
    outline: 2px solid var(--primary-500);
    outline-offset: 2px;
  }

  @media (min-width: 768px) {
    .feature-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 992px) {
    .hero {
      grid-template-columns: 1.02fr 0.98fr;
      gap: 4rem;
      padding: 3.25rem 0 5.5rem;
    }

    .hero-visual {
      padding: 1.5rem 1.5rem 8rem;
    }

    .stats-card {
      left: -0.5rem;
      bottom: 0;
    }

    .offer-card {
      top: 1.25rem;
      right: -0.25rem;
    }
  }

  @media (max-width: 600px) {
    .offer-card {
      display: none;
    }

    .hero-visual {
      padding: 1rem 1rem 7.5rem;
    }

    .stats-card {
      left: 0;
      bottom: 0;
      width: 9.5rem;
      padding: 0.75rem 0.85rem;
    }

    .preview-card {
      transform: none;
    }

    .landing-footer {
      justify-content: center;
      text-align: center;
    }
  }
`;

export default Wrapper;
