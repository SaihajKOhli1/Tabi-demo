export interface Dimension {
  id: string
  name: string
  subtitle: string
  description: string
  icon: string
  color: string
  question: string
  lowLabel: string
  highLabel: string
}

export const dimensions: Dimension[] = [
  {
    id: 'emotional',
    name: 'Emotional',
    subtitle: 'Heart & Mind',
    description: 'Managing feelings, processing emotions, and building resilience through life\'s challenges.',
    icon: '💛',
    color: '#C8A96E',
    question: 'How well are you managing your emotions and coping with stress in daily life?',
    lowLabel: 'Overwhelmed',
    highLabel: 'Thriving',
  },
  {
    id: 'physical',
    name: 'Physical',
    subtitle: 'Body & Vitality',
    description: 'Nurturing your body through movement, nourishing food, restful sleep, and mindful self-care.',
    icon: '🌿',
    color: '#8B9D83',
    question: 'How well are you caring for your body through exercise, nutrition, and sleep?',
    lowLabel: 'Neglected',
    highLabel: 'Energized',
  },
  {
    id: 'intellectual',
    name: 'Intellectual',
    subtitle: 'Mind & Growth',
    description: 'Engaging your curiosity, expanding knowledge, and embracing creativity and learning.',
    icon: '✨',
    color: '#9B8EC4',
    question: 'How stimulated and engaged is your mind through learning and creative pursuits?',
    lowLabel: 'Stagnant',
    highLabel: 'Flourishing',
  },
  {
    id: 'social',
    name: 'Social',
    subtitle: 'Connection & Community',
    description: 'Cultivating meaningful relationships, belonging to community, and the joy of human connection.',
    icon: '🤝',
    color: '#C4836E',
    question: 'How rich and fulfilling are your relationships and sense of community?',
    lowLabel: 'Isolated',
    highLabel: 'Connected',
  },
  {
    id: 'spiritual',
    name: 'Spiritual',
    subtitle: 'Purpose & Meaning',
    description: 'Finding meaning, living aligned with your values, and cultivating inner peace and mindfulness.',
    icon: '🌙',
    color: '#6E8EC4',
    question: 'How connected do you feel to your purpose, values, and inner sense of meaning?',
    lowLabel: 'Adrift',
    highLabel: 'Grounded',
  },
  {
    id: 'occupational',
    name: 'Occupational',
    subtitle: 'Work & Balance',
    description: 'Finding satisfaction in your work, maintaining healthy boundaries, and career fulfillment.',
    icon: '🌱',
    color: '#6EB89B',
    question: 'How satisfied are you with your career and work-life balance?',
    lowLabel: 'Unfulfilled',
    highLabel: 'Purposeful',
  },
  {
    id: 'financial',
    name: 'Financial',
    subtitle: 'Security & Planning',
    description: 'Managing resources wisely, building security, and reducing financial stress for peace of mind.',
    icon: '🌾',
    color: '#B8A96E',
    question: 'How secure and confident do you feel about your financial wellbeing and planning?',
    lowLabel: 'Anxious',
    highLabel: 'Secure',
  },
  {
    id: 'environmental',
    name: 'Environmental',
    subtitle: 'Space & Nature',
    description: 'Thriving in nurturing physical spaces, connecting with nature, and feeling safe in your environment.',
    icon: '🍃',
    color: '#7AAB8A',
    question: 'How nourishing and uplifting is your physical environment and connection to nature?',
    lowLabel: 'Draining',
    highLabel: 'Restorative',
  },
]
