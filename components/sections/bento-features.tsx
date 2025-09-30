"use client";

import { motion } from "framer-motion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Webhook, 
  GitBranch, 
  BarChart3, 
  Shield, 
  Database
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function BentoFeatures() {
  const features = [
    {
      title: "受控自动化",
      description: "Issue 完成时自动创建完成记录，同步 GitHub 状态",
      icon: Webhook,
      span: "md:col-span-7 md:row-span-2",
      gradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      title: "表格/图像渲染",
      description: "生成燃尽图、统计表，直接嵌入 Notion",
      icon: BarChart3,
      span: "md:col-span-5",
      gradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      title: "GitHub 同步",
      description: "PR/Issue 状态自动回写 Notion",
      icon: GitBranch,
      span: "md:col-span-5",
      gradient: "from-green-500/10 to-emerald-500/10"
    },
    {
      title: "开源 & 自部署",
      description: "完全可控，推荐部署到 Vercel",
      icon: Shield,
      span: "md:col-span-4",
      gradient: "from-orange-500/10 to-red-500/10"
    },
    {
      title: "免费模板",
      description: "Linear 数据模型 + Notion 灵活性",
      icon: Database,
      span: "md:col-span-3",
      gradient: "from-indigo-500/10 to-blue-500/10"
    }
  ];

  return (
    <section id="product" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <Badge variant="secondary">核心卖点</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">
            在 Notion 上实现 Linear 级的交付与复盘
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            结构化数据模型，配合开源渲染与受控自动化，让交付可追溯、复盘更快、周报自动生成
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-12 gap-6 auto-rows-[minmax(140px,auto)]"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className={`${feature.span} col-span-12`}
            >
              <Card className="h-full group hover:shadow-lg transition-all duration-300 overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <CardHeader className="relative">
                  <feature.icon className="w-8 h-8 mb-4 text-primary" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
