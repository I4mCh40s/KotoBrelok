import React from 'react';

export interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
}

export interface GalleryItem {
  id: number;
  src: string;
  caption: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}