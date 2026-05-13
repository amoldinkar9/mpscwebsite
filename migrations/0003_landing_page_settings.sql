-- Migration to add landing page default settings

INSERT OR REPLACE INTO site_settings (key, value) VALUES
('sticky_text', 'Rajyaseva: 10 June | Gat-B: 14 June — वेळ कमी आहे'),
('navbar_cta', '₹9 मध्ये Test सुरू करा'),
('hero_badge', 'MPSC 2026 • Rajyaseva + Gat-B'),
('hero_h1', 'MPSC Exam आधी Chalu Ghadamodi पक्के करा — फक्त ₹9 मध्ये.'),
('hero_subheadline', 'Current Affairs + Static GS एकत्र Revise करा. Payment नंतर Test लगेच Unlock. Explanation Profile मध्ये Lifetime Save.'),
('hero_cta', '₹9 मध्ये Test सुरू करा'),
('hero_micro_text', 'Payment नंतर लगेच Test Unlock — Waiting नाही'),

('proof_1_value', '10,000+'),
('proof_1_label', 'Students ने Test दिली'),
('proof_2_value', '₹9'),
('proof_2_label', 'एका चहापेक्षा कमी'),
('proof_3_value', 'Instant'),
('proof_3_label', 'Payment नंतर Access'),
('proof_4_value', 'Lifetime'),
('proof_4_label', 'Explanation Profile मध्ये'),

('pain_h2', 'Merit List आणि Non-Merit List मध्ये फरक किती?'),
('pain_callout_big', 'फक्त 2–3 Marks'),
('pain_callout_small', 'हा फरक Chalu Ghadamodi मधून येतो.'),
('pain_body', 'बरेच Students Static GS साठी महिनोंमहिने मेहनत घेतात. पण Chalu Ghadamodi कडे दुर्लक्ष होतं. परिणाम? Merit List हुकते. आणखी एक वर्ष जातं.'),
('pain_rhetorical', 'Chalu Ghadamodi आणि Static GS एकत्र Revise करता आलं तर?'),

('solution_h2', 'हे Tests वेगळे का आहेत?'),
('solution_subtext', 'फक्त Current Affairs नाही — प्रत्येक प्रश्न Static GS शी Connected.'),

('how_it_works_h2', '3 Steps — Test सुरू!'),
('how_it_works_step1_title', 'Test निवडा'),
('how_it_works_step1_desc', 'Chalu Ghadamodi Test Series मधून Rajyaseva किंवा Gat-B साठी Test निवडा.'),
('how_it_works_step2_title', '₹9 UPI Payment करा'),
('how_it_works_step2_desc', 'Google Pay, PhonePe, Paytm — कुठल्याही UPI ने. Payment Confirm = Test लगेच Unlock.'),
('how_it_works_step3_title', 'Test सोडवा — Lifetime Revise करा'),
('how_it_works_step3_desc', 'Instant Score मिळतो. Explanation Profile मध्ये कायमचं Save — Exam आधी कधीही Revise करा.'),

('testimonials_h2', 'Students काय म्हणतात?'),
('faq_h2', 'तुमच्या मनात प्रश्न आहेत?'),

('final_h2', 'Rajyaseva 10 June. Gat-B 14 June.'),
('final_subtext', 'Chalu Ghadamodi तयारी आत्ता करा — नंतर नाही.'),
('final_usp_1', '₹9 फक्त'),
('final_usp_2', 'Instant Access'),
('final_usp_3', 'Lifetime Explanation'),
('final_cta', '₹9 मध्ये Test सुरू करा'),
('final_micro_text', '10,000+ Students ने आधीच सुरू केलं आहे');
