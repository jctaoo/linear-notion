"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, BarChart3, GitBranch } from "lucide-react";

export default function UseCases() {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <Badge variant="secondary">应用场景</Badge>
          <h2 className="text-4xl md:text-5xl font-bold">适合各类团队</h2>
        </motion.div>

        <Tabs defaultValue="team" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="team">产品团队</TabsTrigger>
            <TabsTrigger value="pmo">PMO</TabsTrigger>
            <TabsTrigger value="engineering">工程团队</TabsTrigger>
          </TabsList>
          
          <TabsContent value="team">
            <Card>
              <CardHeader>
                <Users className="w-12 h-12 mb-4 text-primary" />
                <CardTitle>小型产品团队</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  <strong className="text-foreground">痛点：</strong> PR 合并后需要手动更新 Notion，周报制作耗时费力
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">收益：</strong> PR 合并自动标注 Done，周报图表自动生成，节省对齐时间
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <div className="text-sm font-medium mb-2">效果展示</div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>✓ 每周节省 2-3 小时手动同步时间</div>
                    <div>✓ 自动化周报生成，提升透明度</div>
                    <div>✓ 团队交付节奏一目了然</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pmo">
            <Card>
              <CardHeader>
                <BarChart3 className="w-12 h-12 mb-4 text-primary" />
                <CardTitle>PMO</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  <strong className="text-foreground">痛点：</strong> 多项目管理混乱，复盘数据收集困难
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">收益：</strong> 统一模板与仪表盘，周会直接导出复盘报告
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <div className="text-sm font-medium mb-2">效果展示</div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>✓ 多项目统一视图管理</div>
                    <div>✓ 一键生成复盘报告</div>
                    <div>✓ 数据驱动决策支持</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="engineering">
            <Card>
              <CardHeader>
                <GitBranch className="w-12 h-12 mb-4 text-primary" />
                <CardTitle>工程团队</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  <strong className="text-foreground">痛点：</strong> GitHub 和 Notion 状态不一致，手动同步易出错
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">收益：</strong> GitHub 与 Notion 状态一致，减少手动同步与错误
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <div className="text-sm font-medium mb-2">效果展示</div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>✓ 自动同步 PR/Issue 状态</div>
                    <div>✓ 减少人为错误</div>
                    <div>✓ 提升开发效率</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
