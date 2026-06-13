// utils/gemstoneLogic.js - Core recommendation logic
// This file contains the rule-based system for recommending gemstones
// based on the user's zodiac sign and other factors.

// --- GEMSTONE DATABASE ---
// Each gemstone has full details: description, benefits, and usage suggestions
const gemstoneData = {
  Ruby: {
    name: 'Ruby',
    description:
      'Ruby is a precious red gemstone associated with the planet Sun. It is known for its vibrant red color and represents power, passion, and vitality.',
    benefits: [
      'Boosts confidence and leadership qualities',
      'Enhances energy and vitality',
      'Promotes success in career and business',
      'Improves self-expression and creativity',
    ],
    usageSuggestions: [
      'Wear on the ring finger of the right hand',
      'Best worn on Sunday morning',
      'Set in gold for maximum benefit',
      'Should be at least 3 carats in weight',
    ],
    image: 'ruby.png',
  },
  Emerald: {
    name: 'Emerald',
    description:
      'Emerald is a bright green gemstone associated with the planet Mercury. It is known for enhancing intelligence, communication, and analytical thinking.',
    benefits: [
      'Improves memory and intelligence',
      'Enhances communication skills',
      'Helps in business and trade',
      'Promotes creativity and artistic ability',
    ],
    usageSuggestions: [
      'Wear on the little finger of the right hand',
      'Best worn on Wednesday morning',
      'Set in gold or silver',
      'Should be at least 3-4 carats in weight',
    ],
    image: 'emerald.png',
  },
  Pearl: {
    name: 'Pearl',
    description:
      'Pearl is an organic gemstone associated with the Moon. It is known for its calming energy, emotional balance, and connection to the subconscious mind.',
    benefits: [
      'Brings emotional calmness and peace',
      'Enhances intuition and creativity',
      'Improves relationships and family harmony',
      'Helps with anxiety and mood swings',
    ],
    usageSuggestions: [
      'Wear on the little finger of the right hand',
      'Best worn on Monday morning',
      'Set in silver for maximum effect',
      'Should be natural and lustrous',
    ],
    image: 'pearl.png',
  },
  Diamond: {
    name: 'Diamond',
    description:
      'Diamond is the most precious gemstone associated with the planet Venus. It represents love, beauty, luxury, and artistic sensibilities.',
    benefits: [
      'Attracts love, romance, and relationships',
      'Brings luxury and abundance',
      'Enhances artistic and creative talents',
      'Improves social status and recognition',
    ],
    usageSuggestions: [
      'Wear on the middle finger of the right hand',
      'Best worn on Friday morning',
      'Set in platinum or white gold',
      'Should be at least 0.5 carats, flawless quality',
    ],
    image: 'diamond.png',
  },
  Coral: {
    name: 'Coral',
    description:
      'Coral (Red Coral) is associated with the planet Mars. It is known for its fiery energy that boosts courage, determination, and physical strength.',
    benefits: [
      'Builds courage and confidence',
      'Removes obstacles and delays',
      'Enhances physical energy and stamina',
      'Helps in competitions and sports',
    ],
    usageSuggestions: [
      'Wear on the ring finger of the right hand',
      'Best worn on Tuesday morning',
      'Set in gold or copper',
      'Should be at least 5-6 carats in weight',
    ],
    image: 'coral.png',
  },
  'Yellow Sapphire': {
    name: 'Yellow Sapphire',
    description:
      'Yellow Sapphire (Pukhraj) is associated with the planet Jupiter. It is one of the most auspicious gemstones representing wisdom, knowledge, and good fortune.',
    benefits: [
      'Brings good luck, fortune, and prosperity',
      'Enhances wisdom and higher knowledge',
      'Helps in education and academic success',
      'Improves financial stability and wealth',
    ],
    usageSuggestions: [
      'Wear on the index finger of the right hand',
      'Best worn on Thursday morning',
      'Set in gold for best results',
      'Should be at least 4-5 carats in weight',
    ],
    image: 'yellow_sapphire.png',
  },
  'Blue Sapphire': {
    name: 'Blue Sapphire',
    description:
      'Blue Sapphire (Neelam) is associated with the planet Saturn. It is a powerful and fast-acting gemstone known for discipline, career success, and stability.',
    benefits: [
      'Brings rapid career growth and success',
      'Enhances discipline and focus',
      'Provides financial stability',
      'Protects from negative energies',
    ],
    usageSuggestions: [
      'Wear on the middle finger of the right hand',
      'Best worn on Saturday morning',
      'Set in silver or gold',
      'Should be at least 4 carats, try for 3 days before wearing',
    ],
    image: 'blue_sapphire.png',
  },
};

// --- ZODIAC TO GEMSTONE MAPPING ---
// Simple rule: each zodiac sign maps to a specific gemstone
const zodiacGemstoneMap = {
  Aries: 'Ruby',
  Taurus: 'Emerald',
  Gemini: 'Emerald',
  Cancer: 'Pearl',
  Leo: 'Ruby',
  Virgo: 'Emerald',
  Libra: 'Diamond',
  Scorpio: 'Coral',
  Sagittarius: 'Yellow Sapphire',
  Capricorn: 'Blue Sapphire',
  Aquarius: 'Blue Sapphire',
  Pisces: 'Yellow Sapphire',
};

// --- MAIN RECOMMENDATION FUNCTION ---
// Takes a user object and returns the recommended gemstone with full details
function getGemstoneRecommendation(user) {
  // Step 1: Find which gemstone matches the zodiac sign
  const gemstoneName = zodiacGemstoneMap[user.zodiacSign];

  // If no match found (shouldn't happen with valid zodiac), return null
  if (!gemstoneName) {
    return null;
  }

  // Step 2: Get the full details of that gemstone
  const gemstoneDetails = gemstoneData[gemstoneName];

  // Step 3: Return the complete recommendation object
  return {
    gemstone: gemstoneName,
    description: gemstoneDetails.description,
    benefits: gemstoneDetails.benefits,
    usageSuggestions: gemstoneDetails.usageSuggestions,
    image: gemstoneDetails.image,
  };
}

// Export the function and data so other files can use it
module.exports = { getGemstoneRecommendation, gemstoneData, zodiacGemstoneMap };
