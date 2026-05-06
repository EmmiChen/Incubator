import { cn } from '@/lib/utils'
import { Star, TrendingUp, Clock } from 'lucide-react'
import type { SkillUsageRank } from '@/types'

// ============================================
// 类型定义
// ============================================

interface TopSkillsTableProps {
  skills: SkillUsageRank[]
  className?: string
}

// ============================================
// 组件实现 - Design System v3.0
// ============================================

export function TopSkillsTable({ skills, className }: TopSkillsTableProps) {
  return (
    <div 
      className={cn(
        'rounded-2xl overflow-hidden',
        'bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl',
        'border border-border/50',
        'animate-fade-in-up'
      )}
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-border/50">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Top Skills 排行
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50 text-left">
              <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">排名</th>
              <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Skill</th>
              <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">调用次数</th>
              <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">成功率</th>
              <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">满意度</th>
              <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">平均耗时</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {skills.map((skill, index) => (
              <tr 
                key={skill.skillId}
                className="hover:bg-muted/50 transition-colors"
              >
                {/* 排名 */}
                <td className="px-6 py-4">
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold',
                    index === 0 && 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white',
                    index === 1 && 'bg-gradient-to-br from-slate-300 to-slate-400 text-white',
                    index === 2 && 'bg-gradient-to-br from-amber-600 to-amber-700 text-white',
                    index > 2 && 'bg-muted text-muted-foreground'
                  )}>
                    {skill.rank}
                  </div>
                </td>

                {/* Skill 信息 */}
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium">{skill.skillName}</div>
                    <div className="text-sm text-muted-foreground">{skill.category}</div>
                  </div>
                </td>

                {/* 调用次数 */}
                <td className="px-6 py-4">
                  <span className="text-foreground font-semibold">
                    {skill.callCount.toLocaleString()}
                  </span>
                </td>

                {/* 成功率 */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className={cn(
                          'h-full rounded-full',
                          skill.successRate >= 90 && 'bg-gradient-to-r from-emerald-500 to-teal-500',
                          skill.successRate >= 70 && skill.successRate < 90 && 'bg-gradient-to-r from-amber-500 to-orange-500',
                          skill.successRate < 70 && 'bg-gradient-to-r from-red-500 to-pink-500'
                        )}
                        style={{ width: `${skill.successRate}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{skill.successRate}%</span>
                  </div>
                </td>

                {/* 满意度 */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium">{skill.avgRating.toFixed(1)}</span>
                  </div>
                </td>

                {/* 平均耗时 */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{(skill.totalDuration / skill.callCount / 1000).toFixed(1)}s</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {skills.length === 0 && (
        <div className="px-6 py-12 text-center text-muted-foreground">
          暂无数据
        </div>
      )}
    </div>
  )
}

export default TopSkillsTable
