"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, Github, CheckCircle2, ArrowRight } from "lucide-react";

export default function Comparison() {
  return (
    <section id="cloud" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <Badge variant="secondary">部署选择</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">托管 Cloud vs 自部署</h2>
          <p className="text-xl text-muted-foreground">
            根据团队需求选择最合适的方案
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="h-full hover:shadow-xl transition-all group">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Server className="w-10 h-10 text-blue-500" />
                  <Badge>托管版</Badge>
                </div>
                <CardTitle className="text-2xl">Cloud 托管</CardTitle>
                <CardDescription>快速上线，无需运维</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "开箱即用，零配置",
                  "受控自动化行为",
                  "即时渲染服务",
                  "按需配额管理",
                  "适合小团队快速试用"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button className="w-full group-hover:translate-x-1 transition-transform">
                  连接 Cloud
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="h-full hover:shadow-xl transition-all group border-primary/50">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Github className="w-10 h-10 text-primary" />
                  <Badge variant="default">推荐</Badge>
                </div>
                <CardTitle className="text-2xl">自部署 Vercel</CardTitle>
                <CardDescription>完全可控，数据自管</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "完整源码访问",
                  "自定义自动化逻辑",
                  "数据完全掌控",
                  "适合企业/合规需求",
                  "一键部署到 Vercel"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button className="w-full group-hover:translate-x-1 transition-transform">
                  自部署（Vercel）
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
