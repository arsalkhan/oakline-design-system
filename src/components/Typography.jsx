import React from 'react';

/** Display number or headline. Use once per screen at most. */
export const Display = ({ as: Tag = 'p', children }) => <Tag className="ok-display">{children}</Tag>;
/** Screen title. Every screen has exactly one, as its h1. */
export const Title = ({ as: Tag = 'h1', children }) => <Tag className="ok-title">{children}</Tag>;
/** Section label above a group of cards. */
export const Label = ({ as: Tag = 'h2', children }) => <Tag className="ok-label">{children}</Tag>;
/** Supporting sentence under a title. */
export const Body = ({ children }) => <p className="ok-body">{children}</p>;
export const Caption = ({ children }) => <p className="ok-caption">{children}</p>;
