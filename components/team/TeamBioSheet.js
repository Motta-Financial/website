'use client';

import { useRef } from 'react';

export default function TeamBioSheet({ member }) {
  const dialogRef = useRef(null);
  const titleId = `bio-${member.slug}-title`;

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  const closeOnBackdrop = (event) => {
    if (event.target === dialogRef.current) close();
  };

  return (
    <>
      <button type="button" className="motta-tcard__readbio" onClick={open}>
        Read bio
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        className="motta-biosheet"
        aria-labelledby={titleId}
        onClick={closeOnBackdrop}
      >
        <div className="motta-biosheet__panel">
          <span className="motta-biosheet__grip" aria-hidden="true" />
          <div className="motta-biosheet__head">
            <img
              className="motta-biosheet__avatar"
              src={member.image || '/placeholder.svg'}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <div className="motta-biosheet__id">
              <span className="motta-biosheet__group">{member.group}</span>
              <h3 id={titleId} className="motta-biosheet__name">{member.name}</h3>
              <p className="motta-biosheet__role">{member.title}</p>
            </div>
            <button type="button" className="motta-biosheet__close" onClick={close} aria-label="Close bio">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="motta-biosheet__body">
            {member.credentials ? (
              <p className="motta-biosheet__cred">{member.credentials}</p>
            ) : null}
            <p className="motta-biosheet__text">{member.blurb}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
