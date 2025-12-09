import { Header, Footer } from '@/components/layout';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Terms and Conditions</h1>
        <p><strong>Effective Date:</strong> 01/05/2024</p>
        <p>Thank you for choosing Billonboard! This Privacy Policy describes how we collect, use, and protect your personal data when you use our platform. By accessing or using Billonboard, you consent to the terms outlined in this Privacy Policy.</p>

        <h2 style={{ marginBottom: '10px', fontSize: '20px' }}>1. Information We Collect</h2>
        <p><strong>Personal Data:</strong> We may collect personal data such as name, email address, and contact information when you register for an account or interact with our platform.</p>
        <p><strong>Usage Data:</strong> We collect information about your interactions with our platform, including log data, device information, and browsing activity.</p>
        <p><strong>Cookies:</strong> We use cookies and similar tracking technologies to enhance your user experience and analyze usage patterns on our platform.</p>

        <h2 style={{ marginBottom: '10px', fontSize: '20px' }}>2. How We Use Your Information</h2>
        <p><strong>Personalization:</strong> We use your information to personalize your experience on our platform and deliver relevant content and advertisements.</p>
        <p><strong>Communication:</strong> We may use your contact information to send you updates, newsletters, and promotional materials related to our services.</p>
        <p><strong>Analytics:</strong> We analyze usage data to improve our platform, identify trends, and optimize performance.</p>

        <h2 style={{ marginBottom: '10px', fontSize: '20px' }}>3. Data Sharing and Disclosure</h2>
        <p><strong>Third-Party Service Providers:</strong> We may share your information with third-party service providers to facilitate platform functionality, such as hosting services, analytics, and customer support.</p>
        <p><strong>Legal Compliance:</strong> We may disclose your information in response to legal requests, court orders, or government regulations, or to protect our rights, property, or safety.</p>
        <p><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the transaction.</p>

        <h2 style={{ marginBottom: '10px', fontSize: '20px' }}>4. Data Security</h2>
        <p>We implement security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction. However, please note that no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>

        <h2 style={{ marginBottom: '10px', fontSize: '20px' }}>5. Your Rights</h2>
        <p>You have the right to access, correct, or delete your personal data. You may also request restrictions on the processing of your data or object to certain processing activities.</p>
        <p>To exercise your rights or request further information about our data practices, please <a href="#contact">contact us</a>.</p>

        <h2 style={{ marginBottom: '10px', fontSize: '20px' }}>6. Consent for Notification to Ad Agency</h2>
        <p>By using Billonboard, you consent to the notification of the ad agency associated with a certain billboard when you view it for the first time. Upon this notification, we may automatically share your contact information with the ad agency for further interaction or communication.</p>

        <h2 style={{ marginBottom: '10px', fontSize: '20px' }}>7. Changes to This Policy</h2>
        <p>We reserve the right to update or modify this Privacy Policy at any time. Any changes will be effective immediately upon posting the revised policy on our platform.</p>

        <p>By using Billonboard, you acknowledge that you have read, understood, and agreed to these Terms and Conditions. If you have any questions or concerns about our data practices, please <a id="contact" href="contact.html">contact us</a>.</p>
      </main>
      <Footer />
    </div>
  );
}
