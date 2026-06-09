/**
 * resources.js — 预置自我照顾资源数据
 */

const RESOURCES = [
  {
    id: 'res-001',
    category: '呼吸练习',
    title: '4-7-8 放松呼吸法',
    type: 'exercise',
    duration: 5,
    tags: ['焦虑', '紧张', '放松', '睡眠'],
    applicableScenes: ['焦虑时', '睡前', '紧张时'],
    contraindications: [],
    content: '步骤：\n1. 找一个舒适的坐姿，闭上眼睛\n2. 用鼻子吸气4秒\n3. 屏住呼吸7秒\n4. 用嘴缓慢呼气8秒\n5. 重复3-4个循环\n\n提示：如果7秒屏息感到不适，可以缩短为3-4秒，重点是呼气时间比吸气长。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-002',
    category: '呼吸练习',
    title: '腹式呼吸',
    type: 'exercise',
    duration: 8,
    tags: ['焦虑', '压力', '放松', '情绪调节'],
    applicableScenes: ['焦虑时', '压力大时', '需要平静时'],
    contraindications: [],
    content: '步骤：\n1. 平躺或坐直，一手放在胸口，一手放在腹部\n2. 用鼻子缓慢吸气，感受腹部隆起（胸口不动）\n3. 用嘴缓慢呼气，感受腹部收缩\n4. 每次呼吸保持6-8秒\n5. 重复5-10次\n\n提示：想象你的腹部是一个气球，吸气时充气，呼气时放气。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-003',
    category: '身体放松',
    title: '渐进式肌肉放松',
    type: 'exercise',
    duration: 15,
    tags: ['紧张', '焦虑', '疲劳', '放松', '睡眠'],
    applicableScenes: ['紧张时', '睡前', '疲劳时'],
    contraindications: ['肌肉损伤', '骨折'],
    content: '步骤：\n1. 找一个安静的地方，坐下或躺下\n2. 从脚趾开始：紧握5秒，然后放松10秒\n3. 小腿：绷紧5秒，放松10秒\n4. 大腿：紧绷5秒，放松10秒\n5. 腹部：收紧5秒，放松10秒\n6. 双手：握拳5秒，放松10秒\n7. 肩膀：耸肩5秒，放松10秒\n8. 面部：紧绷5秒，放松10秒\n9. 感受全身放松的状态\n\n提示：重点是感受"紧张"和"放松"的对比。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-004',
    category: '身体放松',
    title: '5分钟肩颈拉伸',
    type: 'exercise',
    duration: 5,
    tags: ['疲劳', '紧张', '久坐', '肩颈'],
    applicableScenes: ['久坐后', '疲劳时', '肩颈僵硬时'],
    contraindications: ['颈椎病急性期'],
    content: '步骤：\n1. 头部缓慢向左倾斜，保持15秒，换右侧\n2. 下巴缓慢向胸口靠近，保持15秒\n3. 双肩向上耸起，保持5秒后放松\n4. 双手交叉放在脑后，轻轻前压，保持15秒\n5. 每个动作重复2-3次\n\n提示：动作要缓慢轻柔，不要用力过猛。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-005',
    category: '正念冥想',
    title: '3分钟正念呼吸',
    type: 'meditation',
    duration: 3,
    tags: ['焦虑', '压力', '情绪调节', '正念'],
    applicableScenes: ['焦虑时', '压力大时', '需要专注时'],
    contraindications: [],
    content: '步骤：\n1. 找一个安静的地方坐下\n2. 闭上眼睛，把注意力放在呼吸上\n3. 吸气时，默念"吸入"；呼气时，默念"呼出"\n4. 当思绪飘走时，温柔地把注意力带回呼吸\n5. 不评判任何想法，只是观察\n6. 3分钟后缓慢睁开眼睛\n\n提示：思绪飘走是正常的，每次拉回注意力都是在练习正念。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-006',
    category: '正念冥想',
    title: '身体扫描冥想',
    type: 'meditation',
    duration: 10,
    tags: ['压力', '疲劳', '放松', '正念', '睡眠'],
    applicableScenes: ['睡前', '疲劳时', '需要放松时'],
    contraindications: [],
    content: '步骤：\n1. 平躺，闭上眼睛\n2. 从脚趾开始，注意那里的感觉（温暖、冰冷、紧张、放松）\n3. 缓慢将注意力上移：脚→小腿→膝盖→大腿→臀部\n4. 继续上移：腹部→胸部→背部→肩膀\n5. 手臂→手掌→手指\n6. 脖子→面部→头顶\n7. 感受整个身体的存在\n\n提示：不需要改变任何感觉，只是观察和注意。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-007',
    category: '情绪调节',
    title: '情绪命名练习',
    type: 'exercise',
    duration: 5,
    tags: ['情绪调节', '焦虑', '悲伤', '愤怒'],
    applicableScenes: ['情绪波动时', '说不清感受时', '需要整理思绪时'],
    contraindications: [],
    content: '步骤：\n1. 停下来，问自己："我现在感觉什么？"\n2. 尝试用具体的词描述：不是"不好"，而是"焦虑""失落""烦躁"\n3. 给情绪打分：1-10分，几分？\n4. 问自己："这个情绪在告诉我什么？"\n5. 问自己："我需要什么？"\n6. 允许情绪存在，不急于消除它\n\n提示：给情绪命名本身就能减轻它的强度。这叫做"情绪标签化"。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-008',
    category: '情绪调节',
    title: '感恩三件事',
    type: 'exercise',
    duration: 5,
    tags: ['低落', '悲伤', '幸福', '情绪调节'],
    applicableScenes: ['情绪低落时', '睡前', '想转换心情时'],
    contraindications: [],
    content: '步骤：\n1. 回顾今天，找到3件让你感恩的事\n2. 可以很小：一杯好喝的咖啡、一个微笑、一段好走的路\n3. 对每件事，写下：\n   - 发生了什么\n   - 为什么让你感恩\n   - 你的感受是什么\n4. 感受感恩带来的温暖\n\n提示：坚持每天练习，会逐渐改变你关注事物的倾向。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-009',
    category: '运动活动',
    title: '10分钟散步冥想',
    type: 'exercise',
    duration: 10,
    tags: ['运动', '活动', '焦虑', '疲劳', '正念'],
    applicableScenes: ['需要活动时', '焦虑时', '疲劳时'],
    contraindications: ['行动不便'],
    content: '步骤：\n1. 找一段安静的路线\n2. 开始缓慢行走\n3. 注意脚底接触地面的感觉\n4. 观察周围：5样你能看到的东西\n5. 倾听：4种你能听到的声音\n6. 感受：3样你能触碰到的东西\n7. 闻一闻：2种气味\n8. 慢慢回到正常步伐\n\n提示：这是"5-4-3-2-1"感官练习和散步的结合。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-010',
    category: '运动活动',
    title: '晨间5分钟唤醒拉伸',
    type: 'exercise',
    duration: 5,
    tags: ['运动', '活动', '疲劳', '恢复'],
    applicableScenes: ['起床后', '久坐后', '需要提神时'],
    contraindications: ['急性损伤'],
    content: '步骤：\n1. 双臂上举，全身伸展，保持10秒\n2. 双手触脚趾，保持15秒\n3. 站立，双手叉腰，左右各转体5次\n4. 原地踏步30秒\n5. 深呼吸3次，感受身体被唤醒\n\n提示：动作轻柔，重点是唤醒身体而不是剧烈运动。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-011',
    category: '睡眠改善',
    title: '睡前放松仪式',
    type: 'exercise',
    duration: 15,
    tags: ['睡眠', '放松', '焦虑', '失眠'],
    applicableScenes: ['睡前', '失眠时', '难以入睡时'],
    contraindications: [],
    content: '步骤：\n1. 睡前1小时放下手机\n2. 调暗灯光，播放轻柔音乐\n3. 泡脚或洗个温水澡\n4. 做5次4-7-8呼吸\n5. 写下明天的3件待办（清空大脑）\n6. 躺下，做身体扫描冥想\n7. 如果20分钟还没入睡，起来做点无聊的事再回来\n\n提示：固定的睡前仪式能帮助身体建立"该睡了"的信号。',
    status: 'active',
    version: '1.0'
  },
  {
    id: 'res-012',
    category: '自我关怀',
    title: '自我慈悲信',
    type: 'exercise',
    duration: 10,
    tags: ['悲伤', '低落', '自我关怀', '情绪调节'],
    applicableScenes: ['自我批评时', '情绪低落时', '对自己苛刻时'],
    contraindications: [],
    content: '步骤：\n1. 想一件你正在自责的事\n2. 想象一个好朋友遇到同样的事，你会对TA说什么？\n3. 用同样温暖的语言写给自己\n4. 写一封短信给自己，包含：\n   - 我看到你正在经历...\n   - 这很正常，因为...\n   - 我希望你知道...\n5. 大声读一遍这封信\n\n提示：我们往往对朋友很温柔，对自己却很苛刻。试着把那份温柔也给自己。',
    status: 'active',
    version: '1.0'
  }
]

function getResources() {
  return RESOURCES.filter(r => r.status === 'active')
}

function getResourceById(id) {
  return RESOURCES.find(r => r.id === id && r.status === 'active') || null
}

function getCategories() {
  return [...new Set(RESOURCES.filter(r => r.status === 'active').map(r => r.category))]
}

module.exports = { getResources, getResourceById, getCategories }
