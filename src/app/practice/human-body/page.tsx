import type { Metadata } from 'next'
import { getTopicSets } from '@/lib/practice'
import HumanBodyHub from './HumanBodyHub'

export const metadata: Metadata = {
  title: 'Human Body MCQ Question Bank (Hindi and English)',
  description: 'मानव शरीर के अभ्यास प्रश्न: पाचन, श्वसन, रक्त, तंत्रिका, हार्मोन, कंकाल, जनन। Human body practice MCQs with answers and explanations for UPSC, RAS and State PCS.',
  alternates: { canonical: '/practice/human-body' },
}

export default function HumanBodyPage() {
  return <HumanBodyHub topics={getTopicSets()} />
}
