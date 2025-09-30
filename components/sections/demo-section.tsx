"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Database, BarChart3, ArrowRight, ExternalLink } from "lucide-react";

export default function DemoSection() {
  return (
    <section id="demo" className="py-24 px-4">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            体验完整流程
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            无需连接 Notion，立即体验从事件到可视化的完整闭环
          </p>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" variant="secondary">
                <ExternalLink className="mr-2 w-4 h-4" />
                查看演示 Demo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">交互式 Demo</DialogTitle>
                <DialogDescription>
                  体验从 Issue 完成到报表生成的完整流程（无需连接 Notion）
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5" />
                      模拟 Notion 页面
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { id: 1, title: "实现用户认证模块", status: "Done" },
                      { id: 2, title: "优化 API 性能", status: "In Progress" },
                      { id: 3, title: "编写测试用例", status: "Todo" }
                    ].map((issue) => (
                      <div key={issue.id} className="p-4 border rounded-lg flex items-center justify-between hover:bg-muted/50 transition-colors">
                        <div>
                          <div className="font-medium">{issue.title}</div>
                          <div className="text-sm text-muted-foreground">Issue #{issue.id}</div>
                        </div>
                        <Badge variant={issue.status === "Done" ? "default" : "secondary"}>
                          {issue.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <div className="flex items-center justify-center">
                  <ArrowRight className="w-8 h-8 text-muted-foreground" />
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      自动生成报表
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg p-8 text-center">
                      <BarChart3 className="w-16 h-16 mx-auto mb-4 text-primary" />
                      <p className="text-muted-foreground">燃尽图与统计表自动生成</p>
                      <Button className="mt-4" variant="secondary">
                        复制图片 URL
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
    </section>
  );
}
