'use client'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'
import { ScrollText } from 'lucide-react'

export default function TermsPage() {
  const { t } = useLanguage()

  const sections = [
    {
      h: t('1. शर्तों की स्वीकृति', '1. Acceptance of Terms'),
      p: t(
        'gyrussulcus.com ("वेबसाइट") का उपयोग करके आप इन उपयोग की शर्तों से सहमत होते हैं। यदि आप इनसे सहमत नहीं हैं, तो कृपया वेबसाइट का उपयोग न करें। ये शर्तें हमारी गोपनीयता नीति और अस्वीकरण के साथ पढ़ी जानी चाहिए।',
        'By using gyrussulcus.com (the "Website") you agree to these Terms of Service. If you do not agree, please do not use the Website. These terms should be read together with our Privacy Policy and Disclaimer.'
      ),
    },
    {
      h: t('2. वेबसाइट का उद्देश्य', '2. Purpose of the Website'),
      p: t(
        'Gyrus Sulcus एक शैक्षिक मंच है जो प्रतियोगी परीक्षाओं की तैयारी के लिए हिंदी और अंग्रेज़ी में दैनिक MCQ, लेख, समसामयिकी और अध्ययन सामग्री निःशुल्क उपलब्ध कराता है। यह किसी सरकारी विभाग या परीक्षा संस्था से संबद्ध नहीं है।',
        'Gyrus Sulcus is an educational platform that offers free daily MCQs, articles, current affairs and study material in Hindi and English for competitive examination preparation. It is not affiliated with any government department or examining body.'
      ),
    },
    {
      h: t('3. सामग्री का उपयोग', '3. Use of Content'),
      p: t(
        'आप वेबसाइट की सामग्री को अपने निजी, गैर-व्यावसायिक अध्ययन के लिए पढ़ और उपयोग कर सकते हैं। सामग्री की प्रतिलिपि बनाकर किसी अन्य वेबसाइट, ऐप, पुस्तक या सोशल मीडिया पर पुनः प्रकाशित करना, बेचना या व्यावसायिक उपयोग करना लिखित अनुमति के बिना वर्जित है। किसी लेख का लिंक साझा करने का स्वागत है।',
        'You may read and use the content of the Website for your own personal, non-commercial study. Copying the content to republish it on another website, app, book or social-media page, selling it, or using it commercially is not allowed without written permission. Sharing a link to an article is welcome.'
      ),
    },
    {
      h: t('4. बौद्धिक संपदा', '4. Intellectual Property'),
      p: t(
        'वेबसाइट पर प्रकाशित मूल लेख, प्रश्न, व्याख्याएँ, डिज़ाइन, लोगो और "Gyrus Sulcus" नाम Gyrus Sulcus की संपत्ति हैं। सरकारी प्रेस विज्ञप्तियों, रिपोर्टों और आँकड़ों से लिए गए तथ्य उनके मूल स्रोतों के हैं; हमारे लेख उन्हें अपने शब्दों में समझाते हैं।',
        'The original articles, questions, explanations, design, logo and the name "Gyrus Sulcus" published on the Website are the property of Gyrus Sulcus. Facts taken from government press releases, reports and data belong to their original sources; our articles explain them in our own words.'
      ),
    },
    {
      h: t('5. उपयोगकर्ता का आचरण', '5. User Conduct'),
      p: t(
        'आप सहमत हैं कि वेबसाइट का उपयोग किसी अवैध उद्देश्य के लिए नहीं करेंगे, वेबसाइट या उसके सर्वर को नुकसान पहुँचाने, स्वचालित तरीकों से बड़े पैमाने पर सामग्री निकालने (scraping), या दूसरों के खाते तक अनधिकृत पहुँच का प्रयास नहीं करेंगे।',
        'You agree not to use the Website for any unlawful purpose, not to attempt to harm the Website or its servers, not to extract content in bulk by automated means (scraping), and not to attempt unauthorised access to other people\'s accounts.'
      ),
    },
    {
      h: t('6. खाते और सशुल्क पाठ्यक्रम', '6. Accounts and Paid Courses'),
      p: t(
        'कुछ सुविधाओं के लिए लॉग-इन की आवश्यकता हो सकती है; अपने खाते की गोपनीयता बनाए रखना आपकी ज़िम्मेदारी है। सशुल्क पाठ्यक्रम Gyrus Sulcus ऐप के माध्यम से दिए जाते हैं, और उनकी ख़रीद, भुगतान व रिफ़ंड पर उस ऐप/प्लेटफ़ॉर्म की शर्तें लागू होती हैं।',
        'Some features may require you to log in; you are responsible for keeping your account secure. Paid courses are delivered through the Gyrus Sulcus app, and their purchase, payment and refunds are governed by the terms of that app/platform.'
      ),
    },
    {
      h: t('7. सटीकता और दायित्व की सीमा', '7. Accuracy and Limitation of Liability'),
      p: t(
        'हम हर तथ्य को आधिकारिक स्रोतों से जाँचने का प्रयास करते हैं, फिर भी त्रुटि संभव है। सामग्री "जैसी है" आधार पर दी जाती है। किसी परीक्षा, नियुक्ति या अन्य निर्णय के लिए कृपया संबंधित आधिकारिक अधिसूचना से पुष्टि करें। वेबसाइट के उपयोग से होने वाली किसी हानि के लिए Gyrus Sulcus उत्तरदायी नहीं होगा। कोई त्रुटि दिखे तो संपर्क पृष्ठ से हमें बताएँ, हम उसे सुधारेंगे।',
        'We try to check every fact against official sources, but errors are possible. Content is provided on an "as is" basis. For any examination, recruitment or other decision, please confirm with the relevant official notification. Gyrus Sulcus is not liable for any loss arising from use of the Website. If you spot an error, tell us through the Contact page and we will correct it.'
      ),
    },
    {
      h: t('8. बाहरी लिंक और विज्ञापन', '8. External Links and Advertising'),
      p: t(
        'वेबसाइट पर तृतीय-पक्ष वेबसाइटों के लिंक और विज्ञापन (जैसे Google AdSense) दिखाई दे सकते हैं। विज्ञापनदाता कुकीज़ का उपयोग कर सकते हैं, जिसकी जानकारी हमारी गोपनीयता नीति में है। बाहरी वेबसाइटों की सामग्री या सेवाओं के लिए हम ज़िम्मेदार नहीं हैं।',
        'The Website may show links to third-party websites and advertisements (such as Google AdSense). Advertisers may use cookies, as explained in our Privacy Policy. We are not responsible for the content or services of external websites.'
      ),
    },
    {
      h: t('9. शर्तों में परिवर्तन', '9. Changes to These Terms'),
      p: t(
        'हम समय-समय पर इन शर्तों को अपडेट कर सकते हैं। बदलाव इसी पृष्ठ पर प्रकाशित होंगे और प्रकाशन की तिथि से लागू होंगे। परिवर्तन के बाद वेबसाइट का उपयोग जारी रखने का अर्थ है कि आप नई शर्तें स्वीकार करते हैं।',
        'We may update these terms from time to time. Changes will be published on this page and take effect from the date of publication. Continuing to use the Website after a change means you accept the updated terms.'
      ),
    },
    {
      h: t('10. लागू क़ानून', '10. Governing Law'),
      p: t(
        'ये शर्तें भारत के क़ानूनों के अधीन हैं, और इनसे जुड़े किसी भी विवाद पर भारत के सक्षम न्यायालयों का क्षेत्राधिकार होगा।',
        'These terms are governed by the laws of India, and the competent courts of India shall have jurisdiction over any dispute relating to them.'
      ),
    },
  ]

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-6">
        <ScrollText size={28} className="text-brand-500" />
        <h1 className="text-3xl font-bold text-gray-900">{t('उपयोग की शर्तें', 'Terms of Service')}</h1>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
        <p className="text-sm text-gray-400 mb-6">{t('प्रभावी तिथि: 6 दिसंबर 2026', 'Effective date: 6 December 2026')}</p>
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-bold text-gray-900 mt-6 mb-3">{s.h}</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{s.p}</p>
          </section>
        ))}
        <p className="text-gray-600 text-sm leading-relaxed mt-8">
          {t('प्रश्न या सुझाव के लिए ', 'For questions or suggestions, please use our ')}
          <Link href="/contact" className="text-brand-500 hover:underline">{t('संपर्क पृष्ठ', 'Contact page')}</Link>
          {t(' का उपयोग करें। ', '. ')}
          <Link href="/privacy" className="text-brand-500 hover:underline">{t('गोपनीयता नीति', 'Privacy Policy')}</Link>
          {' · '}
          <Link href="/disclaimer" className="text-brand-500 hover:underline">{t('अस्वीकरण', 'Disclaimer')}</Link>
        </p>
      </div>
    </div>
  )
}
