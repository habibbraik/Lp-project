'use client';

import React, { useState } from 'react';
import { LuMessageCircleMore } from "react-icons/lu";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const ChatFAQ = () => {
  const [messages, setMessages] = useState<
    { type: 'question' | 'answer'; content: string }[]
  >([]);

  // بيانات الأسئلة والأجوبة
  const faqData = [
    {
      question: 'What is the refund policy?',
      answer: 'Our refund policy allows refunds within 30 days of purchase.',
    },
    {
      question: 'How do I track my order?',
      answer: 'You can track your order by visiting your profile page and clicking on "Orders".',
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept credit cards, PayPal, and bank transfers.',
    },
    {
      question: 'How can I contact support?',
      answer: 'You can contact us via email at support@example.com or call us at (123) 456-7890.',
    },
    {
      question: 'What is the refund policy?1',
      answer: 'Our refund policy allows refunds within 30 days of purchase1.',
    },
    {
      question: 'How do I track my order1?',
      answer: 'You can track your order by visiting your profile page and clicking on "Orders1".',
    },
    {
      question: 'What payment methods are accepted1?',
      answer: 'We accept credit cards, PayPal, and bank transfers1.',
    },
    {
      question: 'How can I contact support1?',
      answer: 'You can contact us via email at support@example.com or call us at (123) 456-78901.',
    },
  ];

  // إضافة رسالة (عند اختيار سؤال)
  const handleSelectQuestion = (question: string) => {
    const answer = faqData.find((faq) => faq.question === question)?.answer;
    if (answer) {
      setMessages((prev) => [
        ...prev,
        { type: 'question', content: question },
        { type: 'answer', content: answer },
      ]);
    }
  };

  // دالة لإزالة جميع الأسئلة
  const handleClearAll = () => {
    setMessages([]); // إفراغ جميع الرسائل
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
         style={{
            boxShadow: "0px 2px 7.2px 0px #7D61F2",
          }}
        variant="default" className='h-[37px] w-[37px] bg-[#1E1E1E] hover:bg-[#1E1E1E]/50 rounded-full'>
        <LuMessageCircleMore className='text-[#7D61F2] text-3xl' />
        </Button>
      </DialogTrigger>
      <DialogContent className="   max-h-sm md:max-w-[385px] absolute  right-10 z-[9999999999999999] w-full px-0 py-4 bg-[#292929] border-0">
        <DialogHeader className="px-4">
          <DialogTitle className="text-[#FFFFFF]">Chat FAQ</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* واجهة الدردشة */}
          <div className="h-64 overflow-y-auto bg-[#1E1E1E] p-4 rounded-md space-y-2 scroll-box">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.type === 'question' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`p-2 rounded-lg ${
                    msg.type === 'question'
                      ? 'bg-[#292929] text-[#BCBCBC]'
                      : 'bg-[#7D61F2] text-[#FFFFFF]'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* قائمة الأسئلة */}
          <div className="space-y-2 px-2 border-0 max-h-40 overflow-y-auto scroll-box">
            {faqData.map((faq, index) => (
              <Button
                style={{
                  boxShadow: '3px 4px 7px 0px rgba(0, 0, 0, 0.08)', // equivalent to #00000014
                }}
                key={index}
                variant="outline"
                className="w-full border-0 text-left text-[#BCBCBC] hover:text-[#BCBCBC] bg-[#1E1E1E] hover:bg-[#1E1E1E]/50"
                onClick={() => handleSelectQuestion(faq.question)}
              >
                {faq.question}
              </Button>
            ))}
          </div>

          {/* زر مسح جميع الأسئلة */}
          <div className="mt-4 px-2">
            <Button

              className="w-full bg-[#7D61F2] hover:bg-[#7D61F2]/50"
              onClick={handleClearAll}
            >
              Clear All Questions
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ChatFAQ;
