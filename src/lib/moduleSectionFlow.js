export const clampPageNumber = (value, total) => {
  if (!Number.isFinite(value)) {
    return 1;
  }

  return Math.min(Math.max(value, 1), total);
};

export const formatPageFraction = (page, total) => `Page ${page} / ${total}`;
