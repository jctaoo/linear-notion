"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "我能把托管 webhook 指向我公司内部服务吗？",
      answer: "托管版不支持自定义目标；若需自定义，请选择自部署并在源码中修改 handler。"
    },
    {
      question: "当 Issue 完成时具体发生什么？",
      answer: "我们的服务会在「动态完成记录」数据库新增条目并尝试同步 GitHub PR/Issue 的状态到对应 Notion 条目。"
    },
    {
      question: "表格图片如何嵌入 Notion？",
      answer: "服务返回图片 URL，可直接在 Notion 的 Image 或 Embed 块中引用。"
    },
    {
      question: "数据会在你方保存多久？如何保障隐私？",
      answer: "托管版会短期处理与缓存（默认保留30天）；自部署则由你自行控制。我们严格遵守数据隐私保护规范。"
    },
    {
      question: "如何快速开始？",
      answer: "点击「获取免费模板」按钮，将模板导入你的 Notion Workspace，然后选择连接 Cloud 或自部署即可开始使用。"
    }
  ];

  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <Badge variant="secondary">FAQ</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">常见问题</h2>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <AccordionItem value={`item-${i}`} className="border rounded-lg px-6 bg-card">
                <AccordionTrigger className="hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
