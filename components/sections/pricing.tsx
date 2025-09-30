"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "免费",
      description: "个人与小团队",
      features: [
        "Notion 模板",
        "基础渲染功能",
        "Demo 体验",
        "社区支持"
      ],
      cta: "获取模板",
      variant: "secondary" as const
    },
    {
      name: "Cloud",
      price: "按需计费",
      description: "快速试用与小团队",
      features: [
        "托管受控自动化",
        "高级渲染服务",
        "历史数据保留",
        "优先技术支持"
      ],
      cta: "连接 Cloud",
      variant: "default" as const,
      popular: true
    },
    {
      name: "Enterprise",
      price: "联系我们",
      description: "企业级需求",
      features: [
        "自部署支持",
        "定制化服务",
        "SLA 保障",
        "专属技术顾问"
      ],
      cta: "联系我们",
      variant: "ghost" as const
    }
  ];

  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <Badge variant="secondary">定价方案</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">选择适合你的方案</h2>
          <p className="text-xl text-muted-foreground">
            从免费模板到企业级支持，满足不同规模团队需求
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className={`h-full relative ${plan.popular ? 'border-primary shadow-xl scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <Badge variant="default">最受欢迎</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold">{plan.price}</div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant={plan.variant} className="w-full">
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
