"use client";

import { motion } from "framer-motion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Database, Server, Zap } from "lucide-react";

export default function HowToStart() {
  const steps = [
    {
      number: "01",
      title: "获取模板",
      description: "点击导入到你的 Notion Workspace",
      icon: Database
    },
    {
      number: "02",
      title: "选择运行方式",
      description: "快速托管或完全可控的自部署",
      icon: Server
    },
    {
      number: "03",
      title: "启用自动化",
      description: "完成 Issue 自动新增记录并渲染图片",
      icon: Zap
    }
  ];

  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <Badge variant="secondary">快速开始</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">三步即可启动</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="relative overflow-hidden group hover:shadow-lg transition-all">
                <div className="absolute top-0 right-0 text-8xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors">
                  {step.number}
                </div>
                <CardHeader>
                  <step.icon className="w-12 h-12 mb-4 text-primary" />
                  <CardTitle>{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button size="lg">获取免费模板</Button>
          <Button size="lg" variant="secondary">连接 Cloud</Button>
          <Button size="lg" variant="ghost">自部署（Vercel）</Button>
        </motion.div>
      </div>
    </section>
  );
}
