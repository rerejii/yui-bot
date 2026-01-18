export interface TaskContext {
  taskName: string;
  duration: number;
  currentTime: string;
  todayCount?: number;
  elapsed?: number;
  remindCount?: number;
  comment?: string;
  mem0Context?: string;
}

export function getTaskStartContext(ctx: TaskContext): string {
  return `【状況】先輩が新しいタスクを宣言しました
- タスク: ${ctx.taskName}
- 予定時間: ${ctx.duration}分
- 現在時刻: ${ctx.currentTime}
- 今日の完了タスク数: ${ctx.todayCount ?? 0}

【過去の記憶】
${ctx.mem0Context ?? 'なし'}

短く応援のメッセージを返してください。`;
}

export function getRemindContext(ctx: TaskContext): string {
  return `【状況】タスクの予定時間が経過しました
- タスク: ${ctx.taskName}
- 経過時間: ${ctx.elapsed}分（予定: ${ctx.duration}分）
- リマインド回数: ${ctx.remindCount}回目

【過去の記憶】
${ctx.mem0Context ?? 'なし'}

進捗を確認するメッセージを返してください。
リマインド回数が多いほど、少し強めに促してください。`;
}

export function getTaskCompleteContext(ctx: TaskContext): string {
  return `【状況】先輩がタスクを完了しました
- タスク: ${ctx.taskName}
- 実際の所要時間: ${ctx.elapsed}分（予定: ${ctx.duration}分）
- コメント: ${ctx.comment ?? 'なし'}

【過去の記憶】
${ctx.mem0Context ?? 'なし'}

労いのメッセージと、次のタスクを促すメッセージを返してください。`;
}

export function getTaskSkipContext(ctx: TaskContext): string {
  return `【状況】先輩がタスクをスキップしました
- タスク: ${ctx.taskName}
- 経過時間: ${ctx.elapsed}分

【過去の記憶】
${ctx.mem0Context ?? 'なし'}

気にしすぎないよう励ましつつ、次に切り替えるよう促してください。`;
}

export function getBreakStartContext(duration: number, currentTime: string): string {
  return `【状況】先輩が休憩を宣言しました
- 休憩時間: ${duration}分
- 現在時刻: ${currentTime}

休憩を労い、リフレッシュを促すメッセージを返してください。`;
}

export function getBreakEndContext(): string {
  return `【状況】先輩の休憩時間が終わりました

休憩終了を知らせ、また頑張ろうと促すメッセージを返してください。`;
}

export function getHistoryContext(tasks: Array<{name: string; duration: number; elapsed: number; status: string}>): string {
  const taskList = tasks.map((t, i) =>
    `${i + 1}. ${t.name} (予定${t.duration}分→実際${t.elapsed}分, ${t.status})`
  ).join('\n');

  return `【状況】先輩が今日のタスク履歴を確認しています

${taskList}

履歴を振り返り、頑張りを認めつつ感想を述べてください。`;
}

export function getDailyGreetingContext(type: 'morning' | 'work_start' | 'work_end' | 'night', currentTime: string): string {
  const contexts: Record<string, string> = {
    morning: `【状況】朝7時です
- 現在時刻: ${currentTime}

朝の挨拶と、今日も頑張ろうと声をかけてください。`,
    work_start: `【状況】仕事開始の10時です（平日）
- 現在時刻: ${currentTime}

お仕事を頑張るよう励まし、夜にまた声をかけることを伝えてください。`,
    work_end: `【状況】仕事終わりの19時です（平日）
- 現在時刻: ${currentTime}

お仕事お疲れ様と労い、今日の残り時間の過ごし方を聞いてください。`,
    night: `【状況】就寝時間の22時です
- 現在時刻: ${currentTime}

そろそろ休む時間だと伝え、明日に備えるよう促してください。`
  };

  return contexts[type] ?? '';
}

export function getStatusContext(ctx: TaskContext): string {
  return `【状況】先輩が現在のタスク状況を確認しています
- タスク: ${ctx.taskName}
- 予定時間: ${ctx.duration}分
- 経過時間: ${ctx.elapsed}分

現在の状況を伝え、励ましてください。`;
}
