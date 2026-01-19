/**
 * Generate URL-friendly slug from text
 */
const generateSlug = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w\-]+/g, '')    // Remove non-word chars
    .replace(/\-\-+/g, '-')      // Replace multiple - with single -
    .replace(/^-+/, '')          // Trim - from start
    .replace(/-+$/, '');         // Trim - from end
};

/**
 * Generate unique slug with random suffix if needed
 */
const generateUniqueSlug = async (Model, baseText, excludeId = null) => {
  let slug = generateSlug(baseText);
  let isUnique = false;
  let counter = 0;

  while (!isUnique) {
    const query = excludeId 
      ? { slug, _id: { $ne: excludeId } }
      : { slug };
    
    const existing = await Model.findOne(query);

    if (!existing) {
      isUnique = true;
    } else {
      counter++;
      // Append random suffix
      const randomSuffix = Math.random().toString(36).substring(2, 7);
      slug = `${generateSlug(baseText)}-${randomSuffix}`;
    }

    // Safety: prevent infinite loop
    if (counter > 10) {
      slug = `${generateSlug(baseText)}-${Date.now()}`;
      isUnique = true;
    }
  }

  return slug;
};

module.exports = { generateSlug, generateUniqueSlug };
