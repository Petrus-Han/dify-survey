export const surveyTitle = "AI Native 基础培训课前问卷";

export const surveyDescription =
  "这份问卷仅用于培训前摸底，不记录邮箱到答卷内容中。请按真实情况填写，预计 5 分钟内完成。";

export const questions = [
  {
    id: "q1",
    type: "single",
    prompt: "关于“大模型没有长期记忆”，更准确的理解是：",
    options: [
      "它完全不会利用前文",
      "它主要依赖当前提供的上下文",
      "它会永久记住所有对话"
    ],
    correctIndex: 1,
    explanation: "模型并不会长期稳定记住所有历史，它主要依赖当前这次输入给它的上下文来回答。"
  },
  {
    id: "q2",
    type: "single",
    prompt: "“上下文窗口”更接近下面哪种意思？",
    options: [
      "模型训练过的全部知识",
      "这次回答时能看到的信息范围",
      "模型未来会自动记住的内容"
    ],
    correctIndex: 1,
    explanation: "上下文窗口指的是当前推理时可用的信息范围，不等于长期记忆，也不等于训练语料本体。"
  },
  {
    id: "q3",
    type: "single",
    prompt: "在连续对话里，每一轮实际更接近哪种情况？",
    options: [
      "只看最后一句再回答",
      "把当前上下文和新输入一起再生成",
      "自动读取你电脑里所有相关文件"
    ],
    correctIndex: 1,
    explanation: "每一轮都会基于系统保留的会话上下文和你本轮新输入重新生成，不会自动读取你设备里的所有文件。"
  },
  {
    id: "q4",
    type: "single",
    prompt: "为什么同一个模型有时稳定，有时不稳定？",
    options: [
      "因为模型每天状态不同",
      "因为目标、材料、标准常常没说清",
      "因为只有更贵的模型才稳定"
    ],
    correctIndex: 1,
    explanation: "稳定性更多来自任务定义是否清晰，比如目标、材料、标准、输出格式是否明确。"
  },
  {
    id: "q5",
    type: "single",
    prompt: "想让 AI 输出更稳，最有效的做法通常是：",
    options: [
      "补充目标、材料、标准和输出要求",
      "让它自由发挥",
      "一直说“再改一下”"
    ],
    correctIndex: 0,
    explanation: "结构化输入比模糊催促更有效，先把任务边界和评价标准讲清楚，输出质量会明显更稳。"
  },
  {
    id: "q6",
    type: "single",
    prompt: "Skill 更准确的理解是：",
    options: [
      "一次性的提问句子",
      "一类任务的可复用方法和规则",
      "一段普通聊天记录"
    ],
    correctIndex: 1,
    explanation: "Skill 的本质是把高频任务的方法沉淀成可复用规则，而不是单次 prompt 或聊天历史。"
  },
  {
    id: "q7",
    type: "single",
    prompt: "Skill 相比每次重新写 prompt，最大优势是什么？",
    options: [
      "减少重复说明，提高一致性",
      "让模型自动联网",
      "让人工不再需要复核"
    ],
    correctIndex: 0,
    explanation: "Skill 主要价值是减少重复沟通、统一执行标准；它不会替代人工复核，也不负责联网能力。"
  },
  {
    id: "q8",
    type: "single",
    prompt: "下面哪类任务最适合优先做成 Skill？",
    options: [
      "高频重复、流程稳定的任务",
      "一次性的临时脑暴",
      "完全依赖即时判断的任务"
    ],
    correctIndex: 0,
    explanation: "越是高频、重复、流程稳定的工作越适合做 Skill，一次性或高度临场判断任务不适合先固化。"
  },
  {
    id: "q9",
    type: "single",
    prompt: "人和 AI 更合理的分工是：",
    options: [
      "AI 直接负责最终判断",
      "AI 先处理，人来判断和定稿",
      "所有事情都完全人工做"
    ],
    correctIndex: 1,
    explanation: "合理协作是 AI 先做整理和初稿，人负责判断和定稿，尤其在高风险场景必须人工把关。"
  },
  {
    id: "q10",
    type: "single",
    prompt: "哪类内容最需要人工复核？",
    options: [
      "正式结论、风险判断、对外输出",
      "所有内容都不需要复核",
      "只有排版问题需要复核"
    ],
    correctIndex: 0,
    explanation: "涉及正式结论、风险判断、对外信息时都要人工复核，不能只依赖模型自动输出。"
  },
  {
    id: "q11",
    type: "text",
    prompt: "在 AI 协作中，你目前最常遇到的问题是什么？",
    optional: true,
    placeholder: "例如：结果不稳定、不会迭代、不会把任务组织清楚、担心风险判断不可靠。"
  },
  {
    id: "q12",
    type: "text",
    prompt: "你最希望获得什么样的支持或培训？",
    optional: true,
    placeholder: "例如：真实案例实操、Skill 制作指导、部门模板、结果复核方法。"
  }
];
