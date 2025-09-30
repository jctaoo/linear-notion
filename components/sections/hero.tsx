"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Database,
  Clock,
  CheckCircle2,
  ArrowRight,
  Github,
  FileText,
  Server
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

export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-4 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              <Badge variant="secondary" className="mb-2">
                <Zap className="w-3 h-3 mr-1" />
                开源 · 免费模板
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                把 Notion 变成<br />
                <span className="text-primary">可治理的工程中枢</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                一键导入免费模板；托管 Cloud 或自部署（Vercel），自动记录完成项并同步 GitHub，生成可嵌入报表。
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="group">
                  获取免费模板
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="secondary">
                  查看 Demo
                </Button>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" variant="default">
                  <Server className="mr-2 w-4 h-4" />
                  连接 Cloud
                </Button>
                <Button size="lg" variant="ghost">
                  <Github className="mr-2 w-4 h-4" />
                  自部署（Vercel）
                </Button>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                开源
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                模板免费
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                推荐 Vercel
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                受控自动化
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Animated Cards Stack */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"
              />
              <Card className="relative overflow-hidden border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    Issue 管理
                  </CardTitle>
                  <CardDescription>自动记录完成项并同步 GitHub</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { status: "Done", title: "实现用户认证", icon: CheckCircle2, color: "text-green-500" },
                    { status: "In Progress", title: "API 接口优化", icon: Clock, color: "text-blue-500" },
                    { status: "Todo", title: "编写单元测试", icon: FileText, color: "text-gray-500" }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.2 + 0.5 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                      <div className="flex-1">
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-muted-foreground">{item.status}</div>
                      </div>
                      <Badge variant="secondary">{item.status}</Badge>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
