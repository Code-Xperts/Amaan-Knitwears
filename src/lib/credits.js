/** Licences that require visible attribution next to the image (Creative Commons). */
export const needsAttribution = (credit) => Boolean(credit?.license?.startsWith('CC'));
