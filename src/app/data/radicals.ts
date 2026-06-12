export interface Stroke {
  order: number;
  path: string;
  hint?: string;
}

export interface StrokeOrder {
  totalStrokes: number;
  strokes: Stroke[];
}

export interface Radical {
  id: number;
  radical: string;
  pinyin: string;
  meaningVi: string;
  strokes: number;
  examples: string[];
  strokeOrder?: StrokeOrder;
}

export const RADICALS: Radical[] = [
  { 
    id: 1, radical: '一', pinyin: 'yī', meaningVi: 'nhất (số một)', strokes: 1, examples: ['三', '丁', '不'],
    strokeOrder: {
      totalStrokes: 1,
      strokes: [
        { order: 1, path: 'M20,50 L80,50', hint: 'Từ trái sang phải' }
      ]
    }
  },
  { 
    id: 2, radical: '丨', pinyin: 'gǔn', meaningVi: 'côn (nét sổ)', strokes: 1, examples: ['中', '丰', '串'],
    strokeOrder: {
      totalStrokes: 1,
      strokes: [
        { order: 1, path: 'M50,20 L50,80', hint: 'Từ trên xuống dưới' }
      ]
    }
  },
  { 
    id: 3, radical: '丶', pinyin: 'zhǔ', meaningVi: 'chủ (điểm, dấu chấm)', strokes: 1, examples: ['丸', '丹', '主'],
    strokeOrder: {
      totalStrokes: 1,
      strokes: [
        { order: 1, path: 'M45,45 Q55,45 55,55', hint: 'Chấm nhẹ từ trái qua phải' }
      ]
    }
  },
  { 
    id: 4, radical: '丿', pinyin: 'piě', meaningVi: 'phiệt (nét phẩy)', strokes: 1, examples: ['久', '之', '乍'],
    strokeOrder: {
      totalStrokes: 1,
      strokes: [
        { order: 1, path: 'M80,20 Q50,20 20,80', hint: 'Phẩy từ trên xuống trái' }
      ]
    }
  },
  { 
    id: 5, radical: '乙', pinyin: 'yǐ', meaningVi: 'ất (vị trí thứ 2 trong can)', strokes: 1, examples: ['九', '也', '乾'],
    strokeOrder: {
      totalStrokes: 1,
      strokes: [
        { order: 1, path: 'M25,30 L75,30 L30,70 Q70,70 75,50', hint: 'Nét ngang gập móc' }
      ]
    }
  },
  { 
    id: 6, radical: '亅', pinyin: 'jué', meaningVi: 'quyết (nét móc)', strokes: 1, examples: ['了', '予', '事'],
    strokeOrder: {
      totalStrokes: 1,
      strokes: [
        { order: 1, path: 'M50,20 L50,80 Q50,90 35,80', hint: 'Nét sổ móc' }
      ]
    }
  },
  { 
    id: 7, radical: '二', pinyin: 'èr', meaningVi: 'nhị (số hai)', strokes: 2, examples: ['于', '云', '五'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,35 L75,35', hint: 'Nét ngang trên ngắn' },
        { order: 2, path: 'M15,65 L85,65', hint: 'Nét ngang dưới dài' }
      ]
    }
  },
  { 
    id: 8, radical: '亠', pinyin: 'tóu', meaningVi: 'đầu (không có nghĩa)', strokes: 2, examples: ['亡', '交', '京'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M50,20 Q55,20 55,35', hint: 'Nét chấm trên đầu' },
        { order: 2, path: 'M20,40 L80,40', hint: 'Nét ngang' }
      ]
    }
  },
  { 
    id: 9, radical: '人', pinyin: 'rén', meaningVi: 'nhân (người)', strokes: 2, examples: ['从', '仑', '仓'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M50,20 Q40,50 15,85', hint: 'Nét phẩy bên trái' },
        { order: 2, path: 'M50,20 Q60,50 85,85', hint: 'Nét mác bên phải' }
      ]
    }
  },
  { 
    id: 10, radical: '儿', pinyin: 'ér', meaningVi: 'nhi (trẻ con)', strokes: 2, examples: ['兄', '兆', '先'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M40,30 Q40,50 20,85', hint: 'Nét phẩy' },
        { order: 2, path: 'M60,30 L60,80 Q60,90 85,90', hint: 'Nét cong móc' }
      ]
    }
  },
  { 
    id: 11, radical: '入', pinyin: 'rù', meaningVi: 'nhập (vào)', strokes: 2, examples: ['內', '全', '兩'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M50,20 Q35,30 20,50', hint: 'Nét phẩy ngắn' },
        { order: 2, path: 'M30,30 Q60,50 85,85', hint: 'Nét mác dài' }
      ]
    }
  },
  { 
    id: 12, radical: '八', pinyin: 'bā', meaningVi: 'bát (số tám)', strokes: 2, examples: ['公', '六', '共'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M40,40 Q30,50 15,70', hint: 'Nét phẩy bên trái' },
        { order: 2, path: 'M60,40 Q70,50 85,70', hint: 'Nét mác bên phải' }
      ]
    }
  },
  { 
    id: 13, radical: '冂', pinyin: 'jiōng', meaningVi: 'quynh (vùng biên giới)', strokes: 2, examples: ['冉', '冊', '再'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M30,30 L30,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,30 L75,30 L75,85', hint: 'Nét ngang gập' }
      ]
    }
  },
  { 
    id: 14, radical: '冖', pinyin: 'mì', meaningVi: 'mịch (trùm lên)', strokes: 2, examples: ['冗', '冠', '冤'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,35 Q20,45 20,55', hint: 'Nét chấm trái' },
        { order: 2, path: 'M25,35 L80,35 L80,55', hint: 'Nét ngang gập' }
      ]
    }
  },
  { 
    id: 15, radical: '冫', pinyin: 'bīng', meaningVi: 'băng (nước đá)', strokes: 2, examples: ['冬', '冰', '冶'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M35,35 Q40,35 40,45', hint: 'Nét chấm trên' },
        { order: 2, path: 'M30,75 Q40,75 50,65', hint: 'Nét hất dưới' }
      ]
    }
  },
  { 
    id: 16, radical: '几', pinyin: 'jī', meaningVi: 'kỷ (ghế dựa)', strokes: 2, examples: ['凡', '凭', '凰'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M35,25 Q35,55 25,85', hint: 'Nét phẩy trái' },
        { order: 2, path: 'M35,25 L65,25 L65,80 Q65,90 85,90', hint: 'Nét ngang gập móc' }
      ]
    }
  },
  { 
    id: 17, radical: '凵', pinyin: 'qǔ', meaningVi: 'khảm (há miệng)', strokes: 2, examples: ['凶', '凸', '凹'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M30,35 L30,80 L75,80', hint: 'Nét sổ gập' },
        { order: 2, path: 'M75,35 L75,80', hint: 'Nét sổ phải' }
      ]
    }
  },
  { 
    id: 18, radical: '刀', pinyin: 'dāo', meaningVi: 'đao (con dao)', strokes: 2, examples: ['刃', '分', '切'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,35 L75,35 L75,55 Q75,65 65,60', hint: 'Nét ngang gập móc' },
        { order: 2, path: 'M50,35 Q45,65 25,85', hint: 'Nét phẩy' }
      ]
    }
  },
  { 
    id: 19, radical: '力', pinyin: 'lì', meaningVi: 'lực (sức mạnh)', strokes: 2, examples: ['加', '助', '勉'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,35 L75,35 L75,55 Q75,65 65,60', hint: 'Nét ngang gập móc' },
        { order: 2, path: 'M50,15 Q45,55 25,85', hint: 'Nét phẩy' }
      ]
    }
  },
  { 
    id: 20, radical: '勹', pinyin: 'bāo', meaningVi: 'bao (bao bọc)', strokes: 2, examples: ['勺', '勾', '勿'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M55,15 Q40,25 25,35', hint: 'Nét phẩy' },
        { order: 2, path: 'M25,35 L75,35 L75,85 Q75,95 55,95', hint: 'Nét ngang gập móc' }
      ]
    }
  },
  { 
    id: 21, radical: '匕', pinyin: 'bǐ', meaningVi: 'tỷ (cái thìa)', strokes: 2, examples: ['北', '旨', '疑'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M75,30 Q50,35 25,45', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M35,25 L35,80 Q35,95 85,95', hint: 'Nét sổ gập móc' }
      ]
    }
  },
  { 
    id: 22, radical: '匚', pinyin: 'fāng', meaningVi: 'phương (tủ đựng)', strokes: 2, examples: ['匠', '匡', '匣'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M30,25 L30,85 L75,85', hint: 'Nét sổ gập' }
      ]
    }
  },
  { 
    id: 23, radical: '匸', pinyin: 'xì', meaningVi: 'hệ (che đậy)', strokes: 2, examples: ['匹', '区', '医'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M30,25 L30,85 L75,85 Q80,85 80,75', hint: 'Nét sổ gập móc' }
      ]
    }
  },
  { 
    id: 24, radical: '十', pinyin: 'shí', meaningVi: 'thập (số mười)', strokes: 2, examples: ['千', '午', '升'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M20,50 L80,50', hint: 'Nét ngang' },
        { order: 2, path: 'M50,20 L50,80', hint: 'Nét sổ' }
      ]
    }
  },
  { 
    id: 25, radical: '卜', pinyin: 'bǔ', meaningVi: 'bốc (xem bói)', strokes: 2, examples: ['卞', '占', '卡'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M50,20 L50,85', hint: 'Nét sổ' },
        { order: 2, path: 'M50,50 Q65,50 75,55', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 26, radical: '卩', pinyin: 'jié', meaningVi: 'tiết (đốt tre)', strokes: 2, examples: ['印', '危', '卵'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M35,25 L70,25 L70,55 Q70,65 55,60', hint: 'Nét ngang gập móc' },
        { order: 2, path: 'M35,25 L35,85', hint: 'Nét sổ' }
      ]
    }
  },
  { 
    id: 27, radical: '厂', pinyin: 'hàn', meaningVi: 'hán (sườn núi)', strokes: 2, examples: ['厄', '历', '厚'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,30 L80,30', hint: 'Nét ngang' },
        { order: 2, path: 'M30,30 Q30,65 20,90', hint: 'Nét phẩy' }
      ]
    }
  },
  { 
    id: 28, radical: '厶', pinyin: 'sī', meaningVi: 'khư (riêng tư)', strokes: 2, examples: ['去', '参', '县'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M50,25 L30,65 L70,65', hint: 'Nét phẩy gập' },
        { order: 2, path: 'M55,65 Q65,75 75,85', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 29, radical: '又', pinyin: 'yòu', meaningVi: 'hựu (lại nữa)', strokes: 2, examples: ['叉', '及', '友'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,35 L75,35 L35,85', hint: 'Nét ngang phẩy' },
        { order: 2, path: 'M40,45 Q65,65 85,85', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 30, radical: '口', pinyin: 'kǒu', meaningVi: 'khẩu (cái miệng)', strokes: 3, examples: ['古', '可', '名'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M25,25 L25,75', hint: 'Nét sổ trái' },
        { order: 2, path: 'M25,25 L75,25 L75,75', hint: 'Nét ngang gập' },
        { order: 3, path: 'M25,75 L75,75', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 31, radical: '囗', pinyin: 'wéi', meaningVi: 'vi (vây quanh)', strokes: 3, examples: ['回', '因', '国'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M20,20 L20,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M20,20 L80,20 L80,85', hint: 'Nét ngang gập' },
        { order: 3, path: 'M20,85 L80,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 32, radical: '土', pinyin: 'tǔ', meaningVi: 'thổ (đất)', strokes: 3, examples: ['地', ' ở ', '型'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M25,45 L75,45', hint: 'Nét ngang trên ngắn' },
        { order: 2, path: 'M50,20 L50,75', hint: 'Nét sổ' },
        { order: 3, path: 'M15,75 L85,75', hint: 'Nét ngang dưới dài' }
      ]
    }
  },
  { 
    id: 33, radical: '士', pinyin: 'shì', meaningVi: 'sĩ (kẻ sĩ)', strokes: 3, examples: ['壬', '壮', '声'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M20,45 L80,45', hint: 'Nét ngang trên dài' },
        { order: 2, path: 'M50,15 L50,75', hint: 'Nét sổ' },
        { order: 3, path: 'M30,75 L70,75', hint: 'Nét ngang dưới ngắn' }
      ]
    }
  },
  { 
    id: 34, radical: '夂', pinyin: 'zhǐ', meaningVi: 'truy (đến sau)', strokes: 3, examples: ['处', '备', '复'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M55,15 Q40,25 25,40', hint: 'Nét phẩy' },
        { order: 2, path: 'M25,45 L75,45 L45,85', hint: 'Nét ngang gập phẩy' },
        { order: 3, path: 'M40,55 Q65,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 35, radical: '夊', pinyin: 'suī', meaningVi: 'suy (đi chậm)', strokes: 3, examples: ['夏', '夌', '复'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M55,15 Q40,25 25,40', hint: 'Nét phẩy' },
        { order: 2, path: 'M25,45 L75,45 L45,85', hint: 'Nét ngang gập phẩy' },
        { order: 3, path: 'M35,60 Q65,75 90,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 36, radical: '夕', pinyin: 'xī', meaningVi: 'tịch (đêm tối)', strokes: 3, examples: ['外', '夙', '多'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M50,15 Q40,25 25,40', hint: 'Nét phẩy' },
        { order: 2, path: 'M25,45 L75,45 L45,95 Q40,100 35,90', hint: 'Nét ngang gập móc' },
        { order: 3, path: 'M40,55 Q50,65 55,75', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 37, radical: '大', pinyin: 'dà', meaningVi: 'đại (lớn)', strokes: 3, examples: ['天', '夫', '太'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M15,45 L85,45', hint: 'Nét ngang' },
        { order: 2, path: 'M50,15 Q35,50 15,85', hint: 'Nét phẩy' },
        { order: 3, path: 'M50,45 Q65,65 85,85', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 38, radical: '女', pinyin: 'nǚ', meaningVi: 'nữ (con gái)', strokes: 3, examples: ['好', '如', '妇'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M50,20 Q35,45 40,55 Q50,75 80,75', hint: 'Nét phẩy gập' },
        { order: 2, path: 'M70,25 Q55,55 20,85', hint: 'Nét phẩy' },
        { order: 3, path: 'M25,50 L75,50', hint: 'Nét ngang' }
      ]
    }
  },
  { 
    id: 39, radical: '子', pinyin: 'zǐ', meaningVi: 'tử (con)', strokes: 3, examples: ['孔', '字', '存'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M30,25 L70,25 L35,55', hint: 'Nét ngang gập phẩy' },
        { order: 2, path: 'M50,55 Q65,65 50,85 Q40,95 30,90', hint: 'Nét cong móc' },
        { order: 3, path: 'M20,60 L80,60', hint: 'Nét ngang' }
      ]
    }
  },
  { 
    id: 40, radical: '宀', pinyin: 'mián', meaningVi: 'miên (mái nhà)', strokes: 3, examples: ['安', '宋', '完'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,30', hint: 'Nét chấm trên' },
        { order: 2, path: 'M25,40 Q20,50 20,60', hint: 'Nét chấm trái' },
        { order: 3, path: 'M25,40 L75,40 L75,60', hint: 'Nét ngang gập' }
      ]
    }
  },
  { 
    id: 41, radical: '寸', pinyin: 'cùn', meaningVi: 'thốn (tấc)', strokes: 3, examples: ['寺', '封', '射'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M20,40 L80,40', hint: 'Nét ngang' },
        { order: 2, path: 'M60,15 L60,75 Q60,95 40,90', hint: 'Nét sổ móc' },
        { order: 3, path: 'M40,55 Q45,55 45,65', hint: 'Nét chấm' }
      ]
    }
  },
  { id: 42, radical: '小', pinyin: 'xiǎo', meaningVi: 'tiểu (nhỏ)', strokes: 3, examples: ['少', '尖', '尚'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M50,15 L50,75 Q50,85 40,80', hint: 'Nét sổ móc giữa' },
        { order: 2, path: 'M30,45 Q20,55 20,65', hint: 'Nét chấm trái' },
        { order: 3, path: 'M70,45 Q80,55 80,65', hint: 'Nét chấm phải' }
      ]
    }
  },
  { 
    id: 43, radical: '尢', pinyin: 'wāng', meaningVi: 'uông (yếu đuối)', strokes: 3, examples: ['尤', '就', '尪'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M20,35 L60,35', hint: 'Nét ngang' },
        { order: 2, path: 'M40,15 Q30,50 15,90', hint: 'Nét phẩy' },
        { order: 3, path: 'M40,35 L40,75 Q40,95 85,95', hint: 'Nét sổ cong móc' }
      ]
    }
  },
  { 
    id: 44, radical: '尸', pinyin: 'shī', meaningVi: 'thi (xác chết)', strokes: 3, examples: ['尺', '尼', '尾'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M25,25 L75,25 L75,60', hint: 'Nét ngang gập' },
        { order: 2, path: 'M25,60 L75,60', hint: 'Nét ngang' },
        { order: 3, path: 'M25,25 Q25,60 15,95', hint: 'Nét phẩy' }
      ]
    }
  },
  { 
    id: 45, radical: '屮', pinyin: 'chè', meaningVi: 'triệt (mầm non)', strokes: 3, examples: ['屯', '山', '屮'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M25,35 L25,75 L75,75', hint: 'Nét sổ gập' },
        { order: 2, path: 'M50,15 L50,95', hint: 'Nét sổ giữa' },
        { order: 3, path: 'M75,35 L75,75', hint: 'Nét sổ phải' }
      ]
    }
  },
  { 
    id: 46, radical: '山', pinyin: 'shān', meaningVi: 'sơn (núi)', strokes: 3, examples: ['屹', '屿', '岁'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M50,20 L50,80', hint: 'Nét sổ giữa dài' },
        { order: 2, path: 'M25,45 L25,75 L75,75', hint: 'Nét sổ gập ngang' },
        { order: 3, path: 'M75,45 L75,75', hint: 'Nét sổ phải ngắn' }
      ]
    }
  },
  { 
    id: 47, radical: '巛', pinyin: 'chuān', meaningVi: 'xuyên (sông ngòi)', strokes: 3, examples: ['州', '巡', '巢'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M35,20 Q25,40 25,60', hint: 'Nét phẩy gập 1' },
        { order: 2, path: 'M55,20 Q45,40 45,60', hint: 'Nét phẩy gập 2' },
        { order: 3, path: 'M75,20 Q65,40 65,60', hint: 'Nét phẩy gập 3' }
      ]
    }
  },
  { 
    id: 48, radical: '工', pinyin: 'gōng', meaningVi: 'công (thợ)', strokes: 3, examples: ['左', '巧', '巨'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,25 L50,75', hint: 'Nét sổ' },
        { order: 3, path: 'M20,75 L80,75', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 49, radical: '己', pinyin: 'jǐ', meaningVi: 'kỷ (bản thân)', strokes: 3, examples: ['已', '巳', '巴'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M30,25 L70,25 L65,50', hint: 'Nét ngang gập' },
        { order: 2, path: 'M25,55 L75,55', hint: 'Nét ngang' },
        { order: 3, path: 'M30,80 L80,80 Q85,80 85,60', hint: 'Nét sổ gập cong móc' }
      ]
    }
  },
  { 
    id: 50, radical: '巾', pinyin: 'jīn', meaningVi: 'cân (khăn mặt)', strokes: 3, examples: ['布', '希', '帛'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M30,30 L30,80', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,30 L70,30 L70,80', hint: 'Nét ngang gập' },
        { order: 3, path: 'M50,15 L50,95', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 51, radical: '干', pinyin: 'gān', meaningVi: 'can (thiên can)', strokes: 2, examples: ['平', '年', '并'],
    strokeOrder: {
      totalStrokes: 2,
      strokes: [
        { order: 1, path: 'M25,40 L75,40', hint: 'Nét ngang trên' },
        { order: 2, path: 'M20,70 L80,70', hint: 'Nét ngang dưới' },
        { order: 3, path: 'M50,20 L50,85', hint: 'Nét sổ' }
      ]
    }
  },
  { 
    id: 52, radical: '幺', pinyin: 'yāo', meaningVi: 'yêu (nhỏ)', strokes: 3, examples: ['幻', '幼', '幽'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M50,20 L35,40 L60,40', hint: 'Nét phẩy gập' },
        { order: 2, path: 'M45,40 L30,65 L65,65', hint: 'Nét phẩy gập' },
        { order: 3, path: 'M50,65 Q55,75 55,85', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 53, radical: '广', pinyin: 'guǎng', meaningVi: 'nghiễm (mái nhà)', strokes: 3, examples: ['店', '府', '度'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,30', hint: 'Nét chấm trên' },
        { order: 2, path: 'M25,35 L80,35', hint: 'Nét ngang' },
        { order: 3, path: 'M30,35 Q30,60 20,85', hint: 'Nét phẩy trái' }
      ]
    }
  },
  { 
    id: 54, radical: '廴', pinyin: 'yǐn', meaningVi: 'dẫn (đi dài)', strokes: 3, examples: ['延', '建', '廷'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M35,25 Q40,20 45,25', hint: 'Nét chấm' },
        { order: 2, path: 'M30,40 L70,40 L40,75', hint: 'Nét ngang gập phẩy' },
        { order: 3, path: 'M25,80 Q50,80 85,85', hint: 'Nét mác dài' }
      ]
    }
  },
  { 
    id: 55, radical: '廾', pinyin: 'gǒng', meaningVi: 'củng (hai tay)', strokes: 3, examples: ['弄', '弃', '弈'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M20,45 L80,45', hint: 'Nét ngang' },
        { order: 2, path: 'M35,25 L35,80', hint: 'Nét sổ trái' },
        { order: 3, path: 'M65,25 L65,80', hint: 'Nét sổ phải' }
      ]
    }
  },
  { 
    id: 56, radical: '弋', pinyin: 'yì', meaningVi: 'dặc (bắn cung)', strokes: 3, examples: ['式', '武', '贰'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M20,40 L70,40', hint: 'Nét ngang' },
        { order: 2, path: 'M40,15 Q60,40 75,85 Q80,90 85,80', hint: 'Nét nghiêng móc' },
        { order: 3, path: 'M70,20 Q75,20 75,30', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 57, radical: '弓', pinyin: 'gōng', meaningVi: 'cung (cái cung)', strokes: 3, examples: ['引', '弟', '张'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M30,25 L75,25 L65,45', hint: 'Nét ngang gập' },
        { order: 2, path: 'M30,45 L65,45', hint: 'Nét ngang' },
        { order: 3, path: 'M30,45 L35,80 Q65,80 75,65', hint: 'Nét sổ gập móc' }
      ]
    }
  },
  { 
    id: 58, radical: '彐', pinyin: 'jì', meaningVi: 'ký (đầu con nhím)', strokes: 3, examples: ['归', '当', '录'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M30,30 L75,30 L65,50', hint: 'Nét ngang gập' },
        { order: 2, path: 'M25,55 L80,55', hint: 'Nét ngang giữa' },
        { order: 3, path: 'M30,80 L75,80', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 59, radical: '彡', pinyin: 'shān', meaningVi: 'tam (lông tóc)', strokes: 3, examples: ['形', '彦', '彩'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M70,20 Q50,30 30,45', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M75,45 Q55,55 35,70', hint: 'Nét phẩy giữa' },
        { order: 3, path: 'M80,70 Q60,80 40,95', hint: 'Nét phẩy dưới' }
      ]
    }
  },
  { 
    id: 60, radical: '彳', pinyin: 'chì', meaningVi: 'xích (bước chân trái)', strokes: 3, examples: ['行', '待', '很'],
    strokeOrder: {
      totalStrokes: 3,
      strokes: [
        { order: 1, path: 'M55,20 Q40,30 25,45', hint: 'Nét phẩy ngắn trên' },
        { order: 2, path: 'M55,45 Q40,55 25,70', hint: 'Nét phẩy ngắn dưới' },
        { order: 3, path: 'M35,45 L35,90', hint: 'Nét sổ' }
      ]
    }
  },
  { 
    id: 61, radical: '心', pinyin: 'xīn', meaningVi: 'tâm (quả tim)', strokes: 4, examples: ['必', '忆', '忌'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M30,45 Q25,55 20,65', hint: 'Nét chấm trái' },
        { order: 2, path: 'M40,55 Q55,95 80,75 Q85,70 85,60', hint: 'Nét nằm móc' },
        { order: 3, path: 'M55,45 Q60,45 60,55', hint: 'Nét chấm giữa' },
        { order: 4, path: 'M80,40 Q85,40 85,50', hint: 'Nét chấm phải' }
      ]
    }
  },
  { 
    id: 62, radical: '戈', pinyin: 'gē', meaningVi: 'qua (cây qua)', strokes: 4, examples: ['战', '或', '戚'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M20,45 L70,45', hint: 'Nét ngang' },
        { order: 2, path: 'M40,15 Q60,45 75,90 Q80,95 85,85', hint: 'Nét nghiêng móc' },
        { order: 3, path: 'M40,55 Q30,70 15,85', hint: 'Nét phẩy' },
        { order: 4, path: 'M75,20 Q80,20 80,30', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 63, radical: '戶', pinyin: 'hù', meaningVi: 'hộ (cửa một cánh)', strokes: 4, examples: ['房', '所', '扇'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M40,20 Q60,20 60,30', hint: 'Nét chấm trên' },
        { order: 2, path: 'M25,40 L75,40', hint: 'Nét ngang' },
        { order: 3, path: 'M25,40 L25,60 L75,60', hint: 'Nét sổ gập ngang' },
        { order: 4, path: 'M30,40 Q30,65 20,90', hint: 'Nét phẩy' }
      ]
    }
  },
  { 
    id: 64, radical: '手', pinyin: 'shǒu', meaningVi: 'thủ (tay)', strokes: 4, examples: ['才', '扎', '打'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M75,20 Q50,25 25,35', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M25,50 L75,50', hint: 'Nét ngang ngắn' },
        { order: 3, path: 'M15,75 L85,75', hint: 'Nét ngang dài' },
        { order: 4, path: 'M50,35 L50,85 Q50,95 40,90', hint: 'Nét sổ móc' }
      ]
    }
  },
  { 
    id: 65, radical: '支', pinyin: 'zhī', meaningVi: 'chi (cành cây)', strokes: 4, examples: ['鼓', '翅'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M25,35 L75,35', hint: 'Nét ngang' },
        { order: 2, path: 'M50,20 L50,55', hint: 'Nét sổ' },
        { order: 3, path: 'M50,55 Q35,70 20,85', hint: 'Nét phẩy' },
        { order: 4, path: 'M50,55 Q65,70 85,85', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 66, radical: '攴', pinyin: 'pū', meaningVi: 'phác (đánh nhẹ)', strokes: 4, examples: ['收', '改', '攻'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M35,20 L35,50', hint: 'Nét sổ' },
        { order: 2, path: 'M20,40 L50,40', hint: 'Nét ngang' },
        { order: 3, path: 'M50,20 Q40,50 20,85', hint: 'Nét phẩy' },
        { order: 4, path: 'M30,60 Q55,60 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 67, radical: '文', pinyin: 'wén', meaningVi: 'văn (văn chương)', strokes: 4, examples: ['斌', '斋', '斐'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,30', hint: 'Nét chấm trên' },
        { order: 2, path: 'M20,40 L80,40', hint: 'Nét ngang' },
        { order: 3, path: 'M50,40 Q35,65 20,90', hint: 'Nét phẩy' },
        { order: 4, path: 'M40,55 Q60,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 68, radical: '斗', pinyin: 'dǒu', meaningVi: 'đẩu (cái đấu)', strokes: 4, examples: ['料', '斜', '斟'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M30,25 Q35,25 35,35', hint: 'Nét chấm trái' },
        { order: 2, path: 'M50,20 Q55,20 55,30', hint: 'Nét chấm phải' },
        { order: 3, path: 'M20,55 L80,55', hint: 'Nét ngang' },
        { order: 4, path: 'M60,40 L60,95', hint: 'Nét sổ' }
      ]
    }
  },
  { 
    id: 69, radical: '斤', pinyin: 'jīn', meaningVi: 'cân (cái rìu)', strokes: 4, examples: ['新', '断', '斯'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M70,20 Q50,25 30,35', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M30,35 L30,65', hint: 'Nét sổ trái' },
        { order: 3, path: 'M30,50 L75,50', hint: 'Nét ngang' },
        { order: 4, path: 'M75,35 L75,95', hint: 'Nét sổ phải' }
      ]
    }
  },
  {
    id: 70, radical: '方', pinyin: 'fāng', meaningVi: 'phương (hình vuông)', strokes: 4, examples: ['放', '旅', '族'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,30', hint: 'Nét chấm trên' },
        { order: 2, path: 'M20,40 L80,40', hint: 'Nét ngang' },
        { order: 3, path: 'M50,40 L50,55 Q80,55 75,80 Q70,90 55,85', hint: 'Nét sổ gập móc' },
        { order: 4, path: 'M50,40 Q40,65 20,85', hint: 'Nét phẩy' }
      ]
    }
  },
  { 
    id: 71, radical: '无', pinyin: 'wú', meaningVi: 'vô (không)', strokes: 4, examples: ['既'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M25,30 L75,30', hint: 'Nét ngang trên' },
        { order: 2, path: 'M20,50 L85,50', hint: 'Nét ngang dưới dài' },
        { order: 3, path: 'M50,50 Q40,75 25,90', hint: 'Nét phẩy' },
        { order: 4, path: 'M50,50 L50,80 Q50,90 75,90 Q85,90 85,75', hint: 'Nét sổ gập móc' }
      ]
    }
  },
  { 
    id: 72, radical: '日', pinyin: 'rì', meaningVi: 'nhật (mặt trời)', strokes: 4, examples: ['明', '时', '昨'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M30,25 L30,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,25 L75,25 L75,85', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,55 L75,55', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M30,85 L75,85', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 73, radical: '曰', pinyin: 'yuē', meaningVi: 'viết (nói rằng)', strokes: 4, examples: ['曲', '更', '曷'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M25,30 L25,80', hint: 'Nét sổ trái' },
        { order: 2, path: 'M25,30 L80,30 L80,80', hint: 'Nét ngang gập' },
        { order: 3, path: 'M25,55 L80,55', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M25,80 L80,80', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 74, radical: '月', pinyin: 'yuè', meaningVi: 'nguyệt (mặt trăng)', strokes: 4, examples: ['朋', '朗', '望'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M35,20 Q35,50 25,90', hint: 'Nét phẩy' },
        { order: 2, path: 'M35,20 L75,20 L75,90 Q75,95 65,95', hint: 'Nét ngang gập móc' },
        { order: 3, path: 'M35,45 L75,45', hint: 'Nét ngang giữa trên' },
        { order: 4, path: 'M35,70 L75,70', hint: 'Nét ngang giữa dưới' }
      ]
    }
  },
  { 
    id: 75, radical: '木', pinyin: 'mù', meaningVi: 'mộc (gỗ)', strokes: 4, examples: ['未', '末', '本'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M20,45 L80,45', hint: 'Nét ngang' },
        { order: 2, path: 'M50,15 L50,90', hint: 'Nét sổ' },
        { order: 3, path: 'M50,45 Q35,70 20,90', hint: 'Nét phẩy' },
        { order: 4, path: 'M50,45 Q65,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 76, radical: '欠', pinyin: 'qiàn', meaningVi: 'khiếm (thiếu thốn)', strokes: 4, examples: ['歌', '欢', '欣'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M55,15 Q40,25 25,35', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M25,45 L75,45', hint: 'Nét ngang' },
        { order: 3, path: 'M50,45 Q35,70 20,95', hint: 'Nét phẩy dưới' },
        { order: 4, path: 'M45,55 Q65,75 85,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 77, radical: '止', pinyin: 'zhǐ', meaningVi: 'chỉ (dừng lại)', strokes: 4, examples: ['正', '此', '步'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M50,20 L50,55', hint: 'Nét sổ giữa' },
        { order: 2, path: 'M50,55 L80,55', hint: 'Nét ngang ngắn' },
        { order: 3, path: 'M30,40 L30,85', hint: 'Nét sổ trái' },
        { order: 4, path: 'M30,85 L85,85', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 78, radical: '歹', pinyin: 'dǎi', meaningVi: 'ngạt (xấu xa)', strokes: 4, examples: ['死', '歼', '殃'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang' },
        { order: 2, path: 'M50,25 Q35,50 20,75', hint: 'Nét phẩy' },
        { order: 3, path: 'M35,50 L75,50 L75,80 Q75,90 60,90', hint: 'Nét sổ gập móc' },
        { order: 4, path: 'M50,65 Q55,65 55,75', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 79, radical: '殳', pinyin: 'shū', meaningVi: 'thù (binh khí dài)', strokes: 4, examples: ['段', '毅', '殿'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M30,20 Q35,40 20,60', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M35,25 L75,25 L65,45', hint: 'Nét ngang gập' },
        { order: 3, path: 'M35,55 L75,55 Q55,75 35,95', hint: 'Nét ngang phẩy' },
        { order: 4, path: 'M45,60 Q65,80 85,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 80, radical: '毋', pinyin: 'wú', meaningVi: 'vô (đừng)', strokes: 4, examples: ['每', '毒', '贯'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M30,25 L30,80 Q30,90 80,90', hint: 'Nét sổ gập' },
        { order: 2, path: 'M30,25 L75,25 L75,80 Q75,95 65,95', hint: 'Nét ngang gập móc' },
        { order: 3, path: 'M55,25 Q45,55 35,85', hint: 'Nét phẩy' },
        { order: 4, path: 'M20,55 L85,55', hint: 'Nét ngang' }
      ]
    }
  },
  { 
    id: 81, radical: '比', pinyin: 'bǐ', meaningVi: 'tỷ (so sánh)', strokes: 4, examples: ['毕', '毗', '毙'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M20,45 L45,45', hint: 'Nét ngang ngắn' },
        { order: 2, path: 'M25,25 L25,75 Q25,85 45,85', hint: 'Nét sổ hất' },
        { order: 3, path: 'M60,40 Q50,60 40,80', hint: 'Nét phẩy' },
        { order: 4, path: 'M60,20 L60,80 Q60,95 85,95', hint: 'Nét sổ彎móc' }
      ]
    }
  },
  { 
    id: 82, radical: '毛', pinyin: 'máo', meaningVi: 'mao (lông)', strokes: 4, examples: ['笔', '毯', '毫'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M75,20 Q50,25 25,35', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M30,50 L70,50', hint: 'Nét ngang trên' },
        { order: 3, path: 'M20,70 L80,70', hint: 'Nét ngang dưới' },
        { order: 4, path: 'M50,35 L50,85 Q50,95 75,95', hint: 'Nét sổ彎móc' }
      ]
    }
  },
  { 
    id: 83, radical: '氏', pinyin: 'shì', meaningVi: 'thị (họ)', strokes: 4, examples: ['民', '昏', '氓'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M70,25 Q50,30 30,35', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M35,35 L35,85 Q35,95 50,95', hint: 'Nét sổ hất' },
        { order: 3, path: 'M35,60 L80,60', hint: 'Nét ngang' },
        { order: 4, path: 'M50,35 Q75,60 85,85 Q90,95 75,90', hint: 'Nét móc' }
      ]
    }
  },
  { 
    id: 84, radical: '气', pinyin: 'qì', meaningVi: 'khí (hơi nước)', strokes: 4, examples: ['氧', '氛', '氟'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M75,15 Q50,20 25,30', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M30,45 L70,45', hint: 'Nét ngang trên' },
        { order: 3, path: 'M25,65 L75,65', hint: 'Nét ngang dưới' },
        { order: 4, path: 'M35,65 L85,65 L80,85 Q75,95 60,95', hint: 'Nét ngang gập彎móc' }
      ]
    }
  },
  { 
    id: 85, radical: '水', pinyin: 'shuǐ', meaningVi: 'thủy (nước)', strokes: 4, examples: ['永', '求', '汇'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M50,15 L50,85 Q50,95 40,85', hint: 'Nét sổ móc' },
        { order: 2, path: 'M20,40 L40,40 L25,65', hint: 'Nét ngang phẩy' },
        { order: 3, path: 'M80,30 Q65,45 55,50', hint: 'Nét phẩy' },
        { order: 4, path: 'M55,55 Q70,75 90,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 86, radical: '火', pinyin: 'huǒ', meaningVi: 'hỏa (lửa)', strokes: 4, examples: ['灯', '灰', '灵'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M30,35 Q35,35 35,50', hint: 'Nét chấm trái' },
        { order: 2, path: 'M70,30 Q65,30 65,45', hint: 'Nét phẩy ngắn phải' },
        { order: 3, path: 'M55,20 Q45,60 25,90', hint: 'Nét phẩy dài' },
        { order: 4, path: 'M45,45 Q65,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 87, radical: '爪', pinyin: 'zhǎo', meaningVi: 'trảo (móng vuốt)', strokes: 4, examples: ['爬', '爱', '爵'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M75,20 Q50,25 25,35', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M35,45 Q30,65 20,85', hint: 'Nét phẩy trái' },
        { order: 3, path: 'M55,40 L55,85', hint: 'Nét sổ giữa' },
        { order: 4, path: 'M55,45 Q75,70 90,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 88, radical: '父', pinyin: 'fù', meaningVi: 'phụ (cha)', strokes: 4, examples: ['爸', '爷', '爹'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M40,20 Q35,35 25,45', hint: 'Nét phẩy trái trên' },
        { order: 2, path: 'M60,20 Q65,35 75,45', hint: 'Nét chấm phải trên' },
        { order: 3, path: 'M55,40 Q40,65 20,90', hint: 'Nét phẩy dài' },
        { order: 4, path: 'M45,45 Q65,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 89, radical: '爻', pinyin: 'yáo', meaningVi: 'hào (vạch quẻ)', strokes: 4, examples: ['爽', '爾'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M45,20 Q35,35 25,50', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M35,25 Q55,40 65,50', hint: 'Nét chấm/mác trên' },
        { order: 3, path: 'M45,55 Q35,70 25,85', hint: 'Nét phẩy dưới' },
        { order: 4, path: 'M35,60 Q55,75 65,85', hint: 'Nét chấm/mác dưới' }
      ]
    }
  },
  { 
    id: 90, radical: '爿', pinyin: 'qiáng', meaningVi: 'tường (mảnh gỗ)', strokes: 4, examples: ['状', '将', '牆'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M45,15 L45,90', hint: 'Nét sổ dài' },
        { order: 2, path: 'M45,50 L25,50 L25,65', hint: 'Nét sổ gập' },
        { order: 3, path: 'M25,25 L25,45', hint: 'Nét sổ ngắn' },
        { order: 4, path: 'M25,80 L45,80', hint: 'Nét hất/ngang' }
      ]
    }
  },
  { 
    id: 91, radical: '片', pinyin: 'piàn', meaningVi: 'phiến (mảnh, lá)', strokes: 4, examples: ['版', '牌', '牒'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M55,15 Q45,35 30,55', hint: 'Nét phẩy' },
        { order: 2, path: 'M55,15 L55,90', hint: 'Nét sổ' },
        { order: 3, path: 'M55,60 L80,60', hint: 'Nét ngang' },
        { order: 4, path: 'M80,45 L80,85', hint: 'Nét ngang gập' }
      ]
    }
  },
  { 
    id: 92, radical: '牙', pinyin: 'yá', meaningVi: 'nha (răng)', strokes: 4, examples: ['邪', '雅', '鴉'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M25,30 L75,30', hint: 'Nét ngang' },
        { order: 2, path: 'M55,30 L55,55 L30,55', hint: 'Nét sổ gập' },
        { order: 3, path: 'M55,55 L55,80 Q55,90 40,85', hint: 'Nét sổ móc' },
        { order: 4, path: 'M60,50 Q75,70 85,90', hint: 'Nét mác/phẩy' }
      ]
    }
  },
  { 
    id: 93, radical: '牛', pinyin: 'niú', meaningVi: 'ngưu (con bò)', strokes: 4, examples: ['物', '特', '牧'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M45,25 Q35,35 25,45', hint: 'Nét phẩy ngắn' },
        { order: 2, path: 'M25,50 L75,50', hint: 'Nét ngang trên' },
        { order: 3, path: 'M15,75 L85,75', hint: 'Nét ngang dưới dài' },
        { order: 4, path: 'M50,20 L50,90', hint: 'Nét sổ' }
      ]
    }
  },
  { 
    id: 94, radical: '犬', pinyin: 'quǎn', meaningVi: 'khuyển (con chó)', strokes: 4, examples: ['狗', '猫', '狼'],
    strokeOrder: {
      totalStrokes: 4,
      strokes: [
        { order: 1, path: 'M25,40 L75,40', hint: 'Nét ngang' },
        { order: 2, path: 'M50,40 Q40,65 20,90', hint: 'Nét phẩy' },
        { order: 3, path: 'M45,45 Q65,70 85,90', hint: 'Nét mác' },
        { order: 4, path: 'M70,20 Q75,20 75,30', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 95, radical: '玄', pinyin: 'xuán', meaningVi: 'huyền (màu đen)', strokes: 5, examples: ['率', '玆'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,25', hint: 'Nét chấm' },
        { order: 2, path: 'M25,35 L75,35', hint: 'Nét ngang' },
        { order: 3, path: 'M55,35 L40,55 L65,55', hint: 'Nét phẩy gập' },
        { order: 4, path: 'M50,55 L35,75 L60,75', hint: 'Nét phẩy gập tiếp' },
        { order: 5, path: 'M70,75 Q75,75 75,85', hint: 'Nét chấm/nhỏ' }
      ]
    }
  },
  { 
    id: 96, radical: '玉', pinyin: 'yù', meaningVi: 'ngọc (đá quý)', strokes: 5, examples: ['王', '瑰', '瑶'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M30,30 L70,30', hint: 'Nét ngang trên' },
        { order: 2, path: 'M30,55 L70,55', hint: 'Nét ngang giữa' },
        { order: 3, path: 'M50,30 L50,80', hint: 'Nét sổ' },
        { order: 4, path: 'M20,85 L80,85', hint: 'Nét ngang dưới' },
        { order: 5, path: 'M70,70 Q75,70 75,80', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 97, radical: '瓜', pinyin: 'guā', meaningVi: 'qua (quả dưa)', strokes: 5, examples: ['瓢', '瓣', '瓠'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M70,15 Q50,20 30,30', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M40,30 Q30,55 20,85', hint: 'Nét phẩy trái' },
        { order: 3, path: 'M40,30 L65,30 L65,80 Q65,90 50,90', hint: 'Nét ngang gập móc' },
        { order: 4, path: 'M50,45 Q55,45 55,55', hint: 'Nét chấm giữa' },
        { order: 5, path: 'M55,60 Q70,75 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 98, radical: '瓦', pinyin: 'wǎ', meaningVi: 'ngõa (ngói)', strokes: 5, examples: ['瓶', '瓷', '甄'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M25,25 L70,25', hint: 'Nét ngang' },
        { order: 2, path: 'M50,25 L50,50 L30,50', hint: 'Nét sổ gập' },
        { order: 3, path: 'M50,50 L50,80', hint: 'Nét sổ' },
        { order: 4, path: 'M25,50 L75,50 L75,85 Q75,95 60,95', hint: 'Nét ngang gập彎móc' },
        { order: 5, path: 'M55,65 Q60,65 60,75', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 99, radical: '甘', pinyin: 'gān', meaningVi: 'cam (ngọt)', strokes: 5, examples: ['甚', '甜', '某'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M20,30 L80,30', hint: 'Nét ngang trên dài' },
        { order: 2, path: 'M35,30 L35,80', hint: 'Nét sổ trái' },
        { order: 3, path: 'M65,30 L65,80', hint: 'Nét sổ phải' },
        { order: 4, path: 'M35,55 L65,55', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M20,85 L80,85', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 100, radical: '生', pinyin: 'shēng', meaningVi: 'sinh (sinh đẻ)', strokes: 5, examples: ['产', '隆', '甥'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M45,20 Q35,35 25,45', hint: 'Nét phẩy' },
        { order: 2, path: 'M25,50 L75,50', hint: 'Nét ngang trên' },
        { order: 3, path: 'M30,70 L70,70', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M50,25 L50,90', hint: 'Nét sổ' },
        { order: 5, path: 'M15,90 L85,90', hint: 'Nét ngang dưới dài' }
      ]
    }
  },
  { 
    id: 101, radical: '用', pinyin: 'yòng', meaningVi: 'dụng (dùng)', strokes: 5, examples: ['甩', '甫', '备'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M30,20 L30,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,20 L75,20 L75,85', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,45 L75,45', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M30,70 L75,70', hint: 'Nét ngang dưới' },
        { order: 5, path: 'M52,20 L52,90', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 102, radical: '田', pinyin: 'tián', meaningVi: 'điền (ruộng)', strokes: 5, examples: ['男', '界', '留'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M25,25 L25,75', hint: 'Nét sổ trái' },
        { order: 2, path: 'M25,25 L75,25 L75,75', hint: 'Nét ngang gập' },
        { order: 3, path: 'M50,25 L50,75', hint: 'Nét sổ giữa' },
        { order: 4, path: 'M25,50 L75,50', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M25,75 L75,75', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 103, radical: '疋', pinyin: 'pǐ', meaningVi: 'sơ (đơn vị đo vải)', strokes: 5, examples: ['疏', '疑', '疐'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M30,25 L75,25 L45,45', hint: 'Nét ngang gập phẩy' },
        { order: 2, path: 'M30,45 L70,45', hint: 'Nét ngang' },
        { order: 3, path: 'M40,45 L40,75 Q40,85 25,85', hint: 'Nét sổ móc' },
        { order: 4, path: 'M40,55 Q55,55 60,70', hint: 'Nét phẩy' },
        { order: 5, path: 'M40,65 Q60,65 85,85', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 104, radical: '疒', pinyin: 'nè', meaningVi: 'nạch (bệnh tật)', strokes: 5, examples: ['病', '疼', '痛'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,25', hint: 'Nét chấm trên' },
        { order: 2, path: 'M25,35 L80,35', hint: 'Nét ngang' },
        { order: 3, path: 'M30,35 Q30,60 20,90', hint: 'Nét phẩy' },
        { order: 4, path: 'M35,50 Q40,50 40,60', hint: 'Nét chấm trái' },
        { order: 5, path: 'M20,65 Q25,75 35,75', hint: 'Nét hất' }
      ]
    }
  },
  { 
    id: 105, radical: '癶', pinyin: 'bō', meaningVi: 'bát (gạt ra)', strokes: 5, examples: ['登', '发', '癸'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M20,40 Q40,40 45,25', hint: 'Nét hất trái' },
        { order: 2, path: 'M45,25 Q55,35 25,55', hint: 'Nét phẩy' },
        { order: 3, path: 'M55,25 Q65,25 80,40', hint: 'Nét chấm phải' },
        { order: 4, path: 'M55,45 Q40,65 20,85', hint: 'Nét phẩy' },
        { order: 5, path: 'M50,55 Q70,65 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 106, radical: '白', pinyin: 'bái', meaningVi: 'bạch (màu trắng)', strokes: 5, examples: ['百', '의', '皆'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M52,15 Q45,25 35,35', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M30,35 L30,85', hint: 'Nét sổ trái' },
        { order: 3, path: 'M30,35 L75,35 L75,85', hint: 'Nét ngang gập' },
        { order: 4, path: 'M30,60 L75,60', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M30,85 L75,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 107, radical: '皮', pinyin: 'pí', meaningVi: 'bì (da)', strokes: 5, examples: ['皱', '颇', '皴'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M55,15 Q45,30 25,45', hint: 'Nét phẩy' },
        { order: 2, path: 'M25,40 L70,40 L70,55 Q70,65 45,60', hint: 'Nét ngang gập phẩy' },
        { order: 3, path: 'M45,40 L45,85 Q45,95 35,90', hint: 'Nét sổ móc' },
        { order: 4, path: 'M20,60 Q30,60 35,70', hint: 'Nét hất' },
        { order: 5, path: 'M45,55 Q65,65 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 108, radical: '皿', pinyin: 'mǐn', meaningVi: 'mãnh (bát đĩa)', strokes: 5, examples: ['盆', '盐', '蓝'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M35,30 L35,75', hint: 'Nét sổ trái' },
        { order: 2, path: 'M35,30 L70,30 L70,75', hint: 'Nét ngang gập' },
        { order: 3, path: 'M47,30 L47,75', hint: 'Nét sổ giữa trái' },
        { order: 4, path: 'M58,30 L58,75', hint: 'Nét sổ giữa phải' },
        { order: 5, path: 'M20,75 L85,75', hint: 'Nét ngang đóng dài' }
      ]
    }
  },
  { 
    id: 109, radical: '目', pinyin: 'mù', meaningVi: 'mục (mắt)', strokes: 5, examples: ['看', '眼', '眉'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M30,20 L30,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,20 L75,20 L75,85', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,42 L75,42', hint: 'Nét ngang giữa trên' },
        { order: 4, path: 'M30,64 L75,64', hint: 'Nét ngang giữa dưới' },
        { order: 5, path: 'M30,85 L75,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 110, radical: '矛', pinyin: 'máo', meaningVi: 'mâu (cái mâu)', strokes: 5, examples: ['柔', '矜', '矞'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M40,15 L70,15 L35,35', hint: 'Nét ngang phẩy' },
        { order: 2, path: 'M30,40 L75,40 L70,65 Q70,75 55,75', hint: 'Nét ngang gập móc' },
        { order: 3, path: 'M52,40 L52,90', hint: 'Nét sổ' },
        { order: 4, path: 'M52,55 Q40,70 20,85', hint: 'Nét phẩy' },
        { order: 5, path: 'M70,80 Q75,80 75,90', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 111, radical: '矢', pinyin: 'shǐ', meaningVi: 'thỉ (cây tên)', strokes: 5, examples: ['知', '短', '矮'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M70,15 Q50,20 30,30', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M25,45 L75,45', hint: 'Nét ngang trên' },
        { order: 3, path: 'M15,70 L85,70', hint: 'Nét ngang dưới' },
        { order: 4, path: 'M50,45 Q40,70 20,90', hint: 'Nét phẩy' },
        { order: 5, path: 'M50,45 Q65,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 112, radical: '石', pinyin: 'shí', meaningVi: 'thạch (đá)', strokes: 5, examples: ['研', '破', '碑'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M25,30 L75,30', hint: 'Nét ngang' },
        { order: 2, path: 'M50,30 Q40,55 25,80', hint: 'Nét phẩy' },
        { order: 3, path: 'M40,55 L40,85', hint: 'Nét sổ' },
        { order: 4, path: 'M40,55 L75,55 L75,85', hint: 'Nét ngang gập' },
        { order: 5, path: 'M40,85 L75,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 113, radical: '示', pinyin: 'shì', meaningVi: 'thị (chỉ bảo)', strokes: 5, examples: ['神', '福', '礼'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M35,20 L65,20', hint: 'Nét ngang trên ngắn' },
        { order: 2, path: 'M20,40 L80,40', hint: 'Nét ngang dưới dài' },
        { order: 3, path: 'M50,40 L50,85 Q50,95 40,90', hint: 'Nét sổ móc' },
        { order: 4, path: 'M30,55 Q20,65 20,75', hint: 'Nét phẩy' },
        { order: 5, path: 'M70,55 Q80,65 80,75', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 114, radical: '禸', pinyin: 'róu', meaningVi: 'nhựu (vết chân thú)', strokes: 5, examples: ['禹', '离', '禽'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M30,30 L30,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,30 L75,30 L75,85 Q75,95 60,95', hint: 'Nét ngang gập móc' },
        { order: 3, path: 'M30,55 L75,55', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M52,30 L52,75', hint: 'Nét sổ giữa' },
        { order: 5, path: 'M45,75 Q55,85 75,85', hint: 'Nét hất' }
      ]
    }
  },
  { 
    id: 115, radical: '禾', pinyin: 'hé', meaningVi: 'hòa (lúa)', strokes: 5, examples: ['秀', '私', '科'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M75,15 Q50,20 25,30', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M20,50 L80,50', hint: 'Nét ngang' },
        { order: 3, path: 'M50,30 L50,90', hint: 'Nét sổ' },
        { order: 4, path: 'M50,50 Q35,70 15,90', hint: 'Nét phẩy' },
        { order: 5, path: 'M50,50 Q65,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 116, radical: '穴', pinyin: 'xué', meaningVi: 'huyệt (hang lỗ)', strokes: 5, examples: ['空', '穿', '突'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,25', hint: 'Nét chấm trên' },
        { order: 2, path: 'M25,35 Q20,45 20,55', hint: 'Nét chấm trái' },
        { order: 3, path: 'M25,35 L80,35 L80,55', hint: 'Nét ngang gập' },
        { order: 4, path: 'M40,55 Q35,65 25,75', hint: 'Nét phẩy' },
        { order: 5, path: 'M60,55 Q65,65 75,75', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 117, radical: '立', pinyin: 'lì', meaningVi: 'lập (đứng)', strokes: 5, examples: ['站', '童', '端'],
    strokeOrder: {
      totalStrokes: 5,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,30', hint: 'Nét chấm trên' },
        { order: 2, path: 'M25,40 L75,40', hint: 'Nét ngang ngắn' },
        { order: 3, path: 'M35,50 Q30,65 30,75', hint: 'Nét chấm trái' },
        { order: 4, path: 'M65,45 Q70,60 70,75', hint: 'Nét phẩy phải' },
        { order: 5, path: 'M15,85 L85,85', hint: 'Nét ngang dài' }
      ]
    }
  },
  { 
    id: 118, radical: '竹', pinyin: 'zhú', meaningVi: 'trúc (tre)', strokes: 6, examples: ['竿', '笑', '笔'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M40,20 Q30,25 20,35', hint: 'Nét phẩy trái' },
        { order: 2, path: 'M20,45 L45,45', hint: 'Nét ngang trái' },
        { order: 3, path: 'M30,45 L30,70', hint: 'Nét sổ trái' },
        { order: 4, path: 'M80,15 Q70,20 60,30', hint: 'Nét phẩy phải' },
        { order: 5, path: 'M60,40 L85,40', hint: 'Nét ngang phải' },
        { order: 6, path: 'M75,40 L75,70 Q75,80 85,80', hint: 'Nét sổ móc' }
      ]
    }
  },
  { 
    id: 119, radical: '米', pinyin: 'mǐ', meaningVi: 'mè (gạo)', strokes: 6, examples: ['粉', '糖', '糕'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M35,25 Q30,35 30,45', hint: 'Nét chấm trái' },
        { order: 2, path: 'M65,25 Q70,35 70,45', hint: 'Nét phẩy phải' },
        { order: 3, path: 'M20,50 L80,50', hint: 'Nét ngang' },
        { order: 4, path: 'M50,15 L50,85', hint: 'Nét sổ' },
        { order: 5, path: 'M50,50 Q35,70 15,90', hint: 'Nét phẩy' },
        { order: 6, path: 'M50,50 Q65,70 85,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 120, radical: '糸', pinyin: 'mì', meaningVi: 'mịch (sợi tơ)', strokes: 6, examples: ['系', '红', '级'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M50,15 L35,30 L60,30', hint: 'Nét phẩy gập' },
        { order: 2, path: 'M45,30 L30,50 L65,50', hint: 'Nét phẩy gập' },
        { order: 3, path: 'M50,50 Q55,60 55,70', hint: 'Nét chấm trên' },
        { order: 4, path: 'M50,75 L50,95', hint: 'Nét sổ' },
        { order: 5, path: 'M30,80 Q25,85 20,90', hint: 'Nét chấm trái' },
        { order: 6, path: 'M70,80 Q75,85 80,90', hint: 'Nét chấm phải' }
      ]
    }
  },
  { 
    id: 121, radical: '缶', pinyin: 'fǒu', meaningVi: 'phẫu (đồ sành)', strokes: 6, examples: ['缺', '罐', '缸'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M70,15 Q50,20 30,30', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M25,45 L75,45', hint: 'Nét ngang' },
        { order: 3, path: 'M35,45 L35,65', hint: 'Nét sổ trái' },
        { order: 4, path: 'M35,65 L70,65 L70,45', hint: 'Nét ngang gập' },
        { order: 5, path: 'M52,45 L52,85', hint: 'Nét sổ giữa' },
        { order: 6, path: 'M20,85 L80,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 122, radical: '网', pinyin: 'wǎng', meaningVi: 'võng (lưới)', strokes: 6, examples: ['罗', '罚', '罩'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M25,25 L25,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M25,25 L75,25 L75,85', hint: 'Nét ngang gập' },
        { order: 3, path: 'M40,35 Q35,50 35,65', hint: 'Nét phẩy trái' },
        { order: 4, path: 'M45,35 Q50,50 50,65', hint: 'Nét mác/phẩy phải' },
        { order: 5, path: 'M60,35 Q55,50 55,65', hint: 'Nét phẩy trái' },
        { order: 6, path: 'M65,35 Q70,50 70,65', hint: 'Nét mác/phẩy phải' }
      ]
    }
  },
  { 
    id: 123, radical: '羊', pinyin: 'yáng', meaningVi: 'dương (dê)', strokes: 6, examples: ['美', '着', '群'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M40,15 Q35,25 35,35', hint: 'Nét chấm trái' },
        { order: 2, path: 'M60,15 Q65,25 65,35', hint: 'Nét phẩy phải' },
        { order: 3, path: 'M25,45 L75,45', hint: 'Nét ngang ngắn trên' },
        { order: 4, path: 'M30,65 L70,65', hint: 'Nét ngang ngắn giữa' },
        { order: 5, path: 'M15,85 L85,85', hint: 'Nét ngang dài dưới' },
        { order: 6, path: 'M50,45 L50,95', hint: 'Nét sổ' }
      ]
    }
  },
  { 
    id: 124, radical: '羽', pinyin: 'yǔ', meaningVi: 'vũ (lông vũ)', strokes: 6, examples: ['翁', '翅', '翔'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M20,30 L50,30 L50,80 Q50,90 40,90', hint: 'Nét ngang gập móc' },
        { order: 2, path: 'M25,45 L45,45', hint: 'Nét ngang giữa' },
        { order: 3, path: 'M25,70 L45,70', hint: 'Nét ngang dưới' },
        { order: 4, path: 'M60,30 L90,30 L90,80 Q90,90 80,90', hint: 'Nét ngang gập móc' },
        { order: 5, path: 'M65,45 L85,45', hint: 'Nét ngang giữa' },
        { order: 6, path: 'M65,70 L85,70', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 125, radical: '老', pinyin: 'lǎo', meaningVi: 'lão (già)', strokes: 6, examples: ['考', '者', '耆'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M25,35 L75,35', hint: 'Nét ngang ngắn' },
        { order: 2, path: 'M50,15 L50,55', hint: 'Nét sổ' },
        { order: 3, path: 'M15,55 L85,55', hint: 'Nét ngang dài' },
        { order: 4, path: 'M80,25 Q50,50 20,95', hint: 'Nét phẩy dài' },
        { order: 5, path: 'M45,65 Q55,65 55,75', hint: 'Nét chấm' },
        { order: 6, path: 'M35,80 L65,80 L75,95', hint: 'Nét ngang gập' }
      ]
    }
  },
  { 
    id: 126, radical: '而', pinyin: 'ér', meaningVi: 'nhi (và)', strokes: 6, examples: ['耍', '耐', '端'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M20,25 L80,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,25 L50,45', hint: 'Nét sổ giữa trên' },
        { order: 3, path: 'M25,45 L25,85', hint: 'Nét sổ trái' },
        { order: 4, path: 'M25,45 L75,45 L75,85', hint: 'Nét ngang gập' },
        { order: 5, path: 'M42,45 L42,85', hint: 'Nét sổ giữa trái' },
        { order: 6, path: 'M58,45 L58,85', hint: 'Nét sổ giữa phải' }
      ]
    }
  },
  { 
    id: 127, radical: '耒', pinyin: 'lěi', meaningVi: 'lỗi (cái cày)', strokes: 6, examples: ['耕', '耗', '耘'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M20,45 L80,45', hint: 'Nét ngang giữa' },
        { order: 3, path: 'M15,65 L85,65', hint: 'Nét ngang dưới' },
        { order: 4, path: 'M50,15 L50,85', hint: 'Nét sổ' },
        { order: 5, path: 'M50,65 Q35,75 20,85', hint: 'Nét phẩy' },
        { order: 6, path: 'M50,65 Q65,75 80,85', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 128, radical: '耳', pinyin: 'ěr', meaningVi: 'nhĩ (tai)', strokes: 6, examples: ['闻', '联', '聪'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M20,25 L80,25', hint: 'Nét ngang trên dài' },
        { order: 2, path: 'M35,25 L35,85', hint: 'Nét sổ trái' },
        { order: 3, path: 'M45,25 L45,80', hint: 'Nét sổ giữa trái' },
        { order: 4, path: 'M55,25 L55,80', hint: 'Nét sổ giữa phải' },
        { order: 5, path: 'M65,25 L65,95', hint: 'Nét sổ phải dài' },
        { order: 6, path: 'M35,85 L85,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 129, radical: '聿', pinyin: 'yù', meaningVi: 'duật (cây bút)', strokes: 6, examples: ['肃', '肆', '肇'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M50,15 L50,95', hint: 'Nét sổ giữa dài' },
        { order: 2, path: 'M25,30 L75,30 L75,50', hint: 'Nét ngang gập' },
        { order: 3, path: 'M25,50 L75,50', hint: 'Nét ngang' },
        { order: 4, path: 'M30,65 L70,65', hint: 'Nét ngang ngắn 1' },
        { order: 5, path: 'M30,75 L70,75', hint: 'Nét ngang ngắn 2' },
        { order: 6, path: 'M20,85 L80,85', hint: 'Nét ngang dài dưới' }
      ]
    }
  },
  { 
    id: 130, radical: '肉', pinyin: 'ròu', meaningVi: 'nhục (thịt)', strokes: 6, examples: ['肌', '肚', '肝'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M30,20 L30,90', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,20 L75,20 L75,90', hint: 'Nét ngang gập' },
        { order: 3, path: 'M40,35 Q35,45 35,55', hint: 'Nét phẩy trái trên' },
        { order: 4, path: 'M45,35 Q55,45 65,55', hint: 'Nét chấm phải trên' },
        { order: 5, path: 'M40,65 Q35,75 35,85', hint: 'Nét phẩy trái dưới' },
        { order: 6, path: 'M45,65 Q55,75 65,85', hint: 'Nét chấm phải dưới' }
      ]
    }
  },
  { 
    id: 131, radical: '臣', pinyin: 'chén', meaningVi: 'thần (bề tôi)', strokes: 6, examples: ['卧', '臧', '临'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M35,25 L35,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M35,25 L75,25 L75,50', hint: 'Nét ngang gập' },
        { order: 3, path: 'M35,50 L75,50', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M52,50 L52,70', hint: 'Nét sổ ngắn giữa' },
        { order: 5, path: 'M35,70 L75,70', hint: 'Nét ngang trong' },
        { order: 6, path: 'M35,85 L85,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 132, radical: '自', pinyin: 'zì', meaningVi: 'tự (tự mình)', strokes: 6, examples: ['臭', '臬', '皋'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M55,15 Q45,25 35,35', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M35,35 L35,85', hint: 'Nét sổ trái' },
        { order: 3, path: 'M35,35 L70,35 L70,85', hint: 'Nét ngang gập' },
        { order: 4, path: 'M35,52 L70,52', hint: 'Nét ngang giữa 1' },
        { order: 5, path: 'M35,68 L70,68', hint: 'Nét ngang giữa 2' },
        { order: 6, path: 'M35,85 L70,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 133, radical: '至', pinyin: 'zhì', meaningVi: 'chí (đến)', strokes: 6, examples: ['致', '台', '室'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,25 L50,45', hint: 'Nét sổ' },
        { order: 3, path: 'M30,45 L70,45', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M50,45 Q40,65 25,85', hint: 'Nét phẩy' },
        { order: 5, path: 'M50,45 Q65,65 85,85', hint: 'Nét mác' },
        { order: 6, path: 'M15,85 L85,85', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 134, radical: '臼', pinyin: 'jiù', meaningVi: 'cữu (cái cối)', strokes: 6, examples: ['舅', '鼠', '舂'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M40,20 Q30,30 25,45', hint: 'Nét phẩy trái' },
        { order: 2, path: 'M25,45 L25,85', hint: 'Nét sổ trái' },
        { order: 3, path: 'M25,45 L75,45 L75,85', hint: 'Nét ngang gập' },
        { order: 4, path: 'M25,60 L45,60', hint: 'Nét ngang trái' },
        { order: 5, path: 'M55,60 L75,60', hint: 'Nét ngang phải' },
        { order: 6, path: 'M25,85 L75,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 135, radical: '舌', pinyin: 'shé', meaningVi: 'thiết (lưỡi)', strokes: 6, examples: ['甜', '辞', '舔'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M75,20 Q50,25 25,35', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M20,50 L80,50', hint: 'Nét ngang' },
        { order: 3, path: 'M50,35 L50,65', hint: 'Nét sổ' },
        { order: 4, path: 'M35,65 L35,90', hint: 'Nét sổ khẩu' },
        { order: 5, path: 'M35,65 L65,65 L65,90', hint: 'Nét ngang gập' },
        { order: 6, path: 'M35,90 L65,90', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 136, radical: '舛', pinyin: 'chuǎn', meaningVi: 'suyễn (sai chạy)', strokes: 6, examples: ['舞', '舜', '舝'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M45,20 Q35,35 25,50', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M40,40 Q30,55 20,70', hint: 'Nét phẩy dưới' },
        { order: 3, path: 'M20,80 L55,65', hint: 'Nét hất' },
        { order: 4, path: 'M55,25 L85,25 L65,55', hint: 'Nét ngang phẩy' },
        { order: 5, path: 'M65,55 Q55,75 40,95', hint: 'Nét phẩy' },
        { order: 6, path: 'M55,50 Q75,70 90,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 137, radical: '舟', pinyin: 'zhōu', meaningVi: 'chu (thuyền)', strokes: 6, examples: ['般', '航', '船'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M70,20 Q50,25 30,35', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M35,35 L35,85', hint: 'Nét sổ trái' },
        { order: 3, path: 'M35,35 L75,35 L75,85 Q75,95 65,95', hint: 'Nét ngang gập móc' },
        { order: 4, path: 'M35,55 L75,55', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M55,40 Q60,40 60,45', hint: 'Nét chấm trên' },
        { order: 6, path: 'M55,65 Q60,65 60,70', hint: 'Nét chấm dưới' }
      ]
    }
  },
  { 
    id: 138, radical: '艮', pinyin: 'gèn', meaningVi: 'cấn (dừng lại)', strokes: 6, examples: ['良', '艰', '既'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M30,25 L65,25 L65,45', hint: 'Nét ngang gập' },
        { order: 2, path: 'M30,45 L65,45', hint: 'Nét ngang giữa' },
        { order: 3, path: 'M30,65 L65,65', hint: 'Nét ngang dưới' },
        { order: 4, path: 'M30,25 L30,90 Q30,95 40,90', hint: 'Nét sổ hất' },
        { order: 5, path: 'M50,65 Q40,80 25,95', hint: 'Nét phẩy' },
        { order: 6, path: 'M50,65 Q70,80 90,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 139, radical: '色', pinyin: 'sè', meaningVi: 'sắc (màu sắc)', strokes: 6, examples: ['艳', '艴', '艵'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M55,15 Q40,25 25,35', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M25,45 L75,45 L65,65', hint: 'Nét ngang gập' },
        { order: 3, path: 'M45,45 L45,65', hint: 'Nét sổ' },
        { order: 4, path: 'M25,65 L70,65', hint: 'Nét ngang' },
        { order: 5, path: 'M35,65 L35,85', hint: 'Nét sổ gập' },
        { order: 6, path: 'M35,85 L75,85 Q80,85 80,75', hint: 'Nét ngang gập móc' }
      ]
    }
  },
  { 
    id: 140, radical: '艸', pinyin: 'cǎo', meaningVi: 'thảo (cỏ)', strokes: 6, examples: ['花', '茶', '草'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M25,20 L25,75', hint: 'Nét sổ giữa trái' },
        { order: 2, path: 'M10,45 L10,65 L40,65', hint: 'Nét sổ gập ngang trái' },
        { order: 3, path: 'M40,45 L40,65', hint: 'Nét sổ phải trái' },
        { order: 4, path: 'M75,20 L75,75', hint: 'Nét sổ giữa phải' },
        { order: 5, path: 'M60,45 L60,65 L90,65', hint: 'Nét sổ gập ngang phải' },
        { order: 6, path: 'M90,45 L90,65', hint: 'Nét sổ phải phải' }
      ]
    }
  },
  { 
    id: 141, radical: '虍', pinyin: 'hū', meaningVi: 'hô (vằn hổ)', strokes: 6, examples: ['虐', '虑', '虚'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M30,15 L30,35', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,15 L75,15 L75,35 Q75,45 65,45', hint: 'Nét ngang gập móc' },
        { order: 3, path: 'M30,35 L75,35', hint: 'Nét ngang' },
        { order: 4, path: 'M30,35 Q30,65 20,85', hint: 'Nét phẩy' },
        { order: 5, path: 'M30,55 L70,55 L70,75', hint: 'Nét ngang gập' },
        { order: 6, path: 'M30,75 L80,75', hint: 'Nét ngang' }
      ]
    }
  },
  { 
    id: 142, radical: '虫', pinyin: 'chóng', meaningVi: 'trùng (côn trùng)', strokes: 6, examples: ['蛇', '蚁', '蜂'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M35,25 L35,55', hint: 'Nét sổ trái khẩu' },
        { order: 2, path: 'M35,25 L75,25 L75,55', hint: 'Nét ngang gập' },
        { order: 3, path: 'M35,40 L75,40', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M35,55 L75,55', hint: 'Nét ngang đóng' },
        { order: 5, path: 'M55,15 L55,75', hint: 'Nét sổ giữa' },
        { order: 6, path: 'M25,85 L85,65', hint: 'Nét chấm hất' }
      ]
    }
  },
  { 
    id: 143, radical: '血', pinyin: 'xuè', meaningVi: 'huyết (máu)', strokes: 6, examples: ['众', 'nút', '衅'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M70,15 Q50,20 30,25', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M35,35 L35,70', hint: 'Nét sổ trái' },
        { order: 3, path: 'M35,35 L75,35 L75,70', hint: 'Nét ngang gập' },
        { order: 4, path: 'M35,50 L75,50', hint: 'Nét ngang giữa 1' },
        { order: 5, path: 'M35,60 L75,60', hint: 'Nét ngang giữa 2' },
        { order: 6, path: 'M20,85 L85,85', hint: 'Nét ngang đóng dài' }
      ]
    }
  },
  { 
    id: 144, radical: '行', pinyin: 'xíng', meaningVi: 'hành (đi)', strokes: 6, examples: ['街', '衙', '衍'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M40,20 Q30,30 25,40', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M40,45 Q30,55 25,65', hint: 'Nét phẩy dưới' },
        { order: 3, path: 'M30,40 L30,90', hint: 'Nét sổ trái' },
        { order: 4, path: 'M45,30 L85,30', hint: 'Nét ngang trên' },
        { order: 5, path: 'M45,55 L85,55', hint: 'Nét ngang dưới' },
        { order: 6, path: 'M75,30 L75,85 Q75,95 65,95', hint: 'Nét sổ móc' }
      ]
    }
  },
  { 
    id: 145, radical: '衣', pinyin: 'yī', meaningVi: 'y (áo)', strokes: 6, examples: ['袋', '袍', '袒'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,25', hint: 'Nét chấm trên' },
        { order: 2, path: 'M25,35 L75,35', hint: 'Nét ngang' },
        { order: 3, path: 'M50,35 Q35,60 15,85', hint: 'Nét phẩy' },
        { order: 4, path: 'M50,35 L50,55 L85,55 Q85,65 75,65', hint: 'Nét sổ gập móc' },
        { order: 5, path: 'M65,45 Q55,65 45,85', hint: 'Nét phẩy phải' },
        { order: 6, path: 'M55,60 Q75,75 90,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 146, radical: '襾', pinyin: 'yà', meaningVi: 'á (che đậy)', strokes: 6, examples: ['西', '要', '覆'],
    strokeOrder: {
      totalStrokes: 6,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M30,25 L30,75', hint: 'Nét sổ trái' },
        { order: 3, path: 'M30,25 L70,25 L70,75', hint: 'Nét ngang gập' },
        { order: 4, path: 'M40,40 Q35,55 35,65', hint: 'Nét phẩy trái' },
        { order: 5, path: 'M60,40 Q65,55 65,65', hint: 'Nét phẩy phải' },
        { order: 6, path: 'M30,75 L70,75', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 147, radical: '見', pinyin: 'jiàn', meaningVi: 'kiến (nhìn)', strokes: 7, examples: ['规', '视', '览'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M30,25 L30,65', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,25 L75,25 L75,65', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,40 L75,40', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M30,55 L75,55', hint: 'Nét ngang giữa 2' },
        { order: 5, path: 'M30,65 L75,65', hint: 'Nét ngang đóng' },
        { order: 6, path: 'M40,65 Q30,80 15,95', hint: 'Nét phẩy' },
        { order: 7, path: 'M60,65 L60,85 Q60,95 85,95', hint: 'Nét sổ gập móc' }
      ]
    }
  },
  { 
    id: 148, radical: '角', pinyin: 'jiǎo', meaningVi: 'giác (sừng)', strokes: 7, examples: ['解', '触', '觞'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M55,15 Q45,20 35,25', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M30,35 L75,35 L65,55', hint: 'Nét ngang gập' },
        { order: 3, path: 'M40,40 Q30,60 20,85', hint: 'Nét phẩy' },
        { order: 4, path: 'M40,55 L80,55 L75,85 Q75,95 65,95', hint: 'Nét ngang gập móc' },
        { order: 5, path: 'M45,70 L75,70', hint: 'Nét ngang giữa' },
        { order: 6, path: 'M40,85 L80,85', hint: 'Nét ngang đóng' },
        { order: 7, path: 'M55,35 L55,95', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 149, radical: '言', pinyin: 'yán', meaningVi: 'ngôn (nói)', strokes: 7, examples: ['信', '讲', '话'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,25', hint: 'Nét chấm trên' },
        { order: 2, path: 'M20,40 L80,40', hint: 'Nét ngang dài' },
        { order: 3, path: 'M35,55 L65,55', hint: 'Nét ngang ngắn 1' },
        { order: 4, path: 'M35,70 L65,70', hint: 'Nét ngang ngắn 2' },
        { order: 5, path: 'M35,80 L35,95', hint: 'Nét sổ trái khẩu' },
        { order: 6, path: 'M35,80 L65,80 L65,95', hint: 'Nét ngang gập' },
        { order: 7, path: 'M35,95 L65,95', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 150, radical: '谷', pinyin: 'gǔ', meaningVi: 'cốc (khe núi)', strokes: 7, examples: ['豁', '谿', '豀'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M40,20 Q30,25 25,35', hint: 'Nét phẩy trái nhỏ' },
        { order: 2, path: 'M60,20 Q65,25 70,35', hint: 'Nét chấm phải nhỏ' },
        { order: 3, path: 'M45,40 Q35,50 15,65', hint: 'Nét phẩy trái to' },
        { order: 4, path: 'M55,40 Q65,50 85,65', hint: 'Nét mác' },
        { order: 5, path: 'M35,70 L35,90', hint: 'Nét sổ trái khẩu' },
        { order: 6, path: 'M35,70 L65,70 L65,90', hint: 'Nét ngang gập' },
        { order: 7, path: 'M35,90 L65,90', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 151, radical: '豆', pinyin: 'dòu', meaningVi: 'đậu (hạt đậu)', strokes: 7, examples: ['豆腐', '豌', '豊'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M25,20 L75,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M35,30 L35,50', hint: 'Nét sổ trái khẩu' },
        { order: 3, path: 'M35,30 L65,30 L65,50', hint: 'Nét ngang gập' },
        { order: 4, path: 'M35,50 L65,50', hint: 'Nét ngang đóng khẩu' },
        { order: 5, path: 'M40,65 Q35,70 35,75', hint: 'Nét chấm trái' },
        { order: 6, path: 'M60,65 Q65,70 65,75', hint: 'Nét chấm phải' },
        { order: 7, path: 'M15,85 L85,85', hint: 'Nét ngang dưới dài' }
      ]
    }
  },
  { 
    id: 152, radical: '豕', pinyin: 'shǐ', meaningVi: 'thỉ (con lợn)', strokes: 7, examples: ['象', '豪', '豫'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M30,25 L70,25', hint: 'Nét ngang' },
        { order: 2, path: 'M50,25 Q40,35 30,45', hint: 'Nét phẩy' },
        { order: 3, path: 'M50,25 L50,55 Q50,95 25,90', hint: 'Nét cong móc' },
        { order: 4, path: 'M50,45 Q40,55 30,65', hint: 'Nét phẩy trên trái' },
        { order: 5, path: 'M50,65 Q40,75 30,85', hint: 'Nét phẩy dưới trái' },
        { order: 6, path: 'M55,35 Q65,45 70,55', hint: 'Nét phẩy ngắn phải' },
        { order: 7, path: 'M55,50 Q75,70 90,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 153, radical: '豸', pinyin: 'zhì', meaningVi: 'trãi (loài sâu không chân)', strokes: 7, examples: ['豹', '豺', '貌'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M55,15 Q45,20 35,25', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M55,25 Q60,25 60,35', hint: 'Nét chấm' },
        { order: 3, path: 'M60,35 Q40,60 20,85', hint: 'Nét phẩy dài' },
        { order: 4, path: 'M35,50 L75,50 L70,75 Q70,85 60,85', hint: 'Nét ngang gập móc' },
        { order: 5, path: 'M45,60 Q40,70 35,80', hint: 'Nét phẩy ngắn 1' },
        { order: 6, path: 'M55,60 Q50,70 45,80', hint: 'Nét phẩy ngắn 2' },
        { order: 7, path: 'M60,55 Q75,70 85,85', hint: 'Nét mác/phẩy' }
      ]
    }
  },
  { 
    id: 154, radical: '貝', pinyin: 'bèi', meaningVi: 'bối (vỏ sò)', strokes: 7, examples: ['负', '财', '贵'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M30,25 L30,75', hint: 'Nét sổ trái' },
        { order: 2, path: 'M30,25 L75,25 L75,75', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,42 L75,42', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M30,58 L75,58', hint: 'Nét ngang giữa 2' },
        { order: 5, path: 'M30,75 L75,75', hint: 'Nét ngang đóng' },
        { order: 6, path: 'M40,80 Q30,90 20,95', hint: 'Nét phẩy' },
        { order: 7, path: 'M65,80 Q75,90 80,95', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 155, radical: '赤', pinyin: 'chì', meaningVi: 'xích (đỏ)', strokes: 7, examples: ['赫', '赦', '赭'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M35,20 L65,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,15 L50,50', hint: 'Nét sổ giữa' },
        { order: 3, path: 'M20,40 L80,40', hint: 'Nét ngang dưới' },
        { order: 4, path: 'M45,50 Q30,65 15,85', hint: 'Nét phẩy trái' },
        { order: 5, path: 'M50,50 L50,75 Q50,85 40,80', hint: 'Nét sổ móc' },
        { order: 6, path: 'M30,65 Q25,70 25,75', hint: 'Nét phẩy ngắn' },
        { order: 7, path: 'M70,65 Q75,70 75,75', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 156, radical: '走', pinyin: 'zǒu', meaningVi: 'tẩu (chạy)', strokes: 7, examples: ['起', '越', '赶'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M30,20 L70,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,15 L50,45', hint: 'Nét sổ trên' },
        { order: 3, path: 'M25,45 L75,45', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M35,45 L35,70', hint: 'Nét sổ dưới' },
        { order: 5, path: 'M15,70 L65,70', hint: 'Nét ngang dưới' },
        { order: 6, path: 'M35,70 L35,85 Q35,95 45,95', hint: 'Nét sổ hất' },
        { order: 7, path: 'M45,60 Q65,80 90,95', hint: 'Nét mác dài' }
      ]
    }
  },
  { 
    id: 157, radical: '足', pinyin: 'zú', meaningVi: 'túc (chân)', strokes: 7, examples: ['跑', '跳', '路'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M35,15 L35,40', hint: 'Nét sổ trái khẩu' },
        { order: 2, path: 'M35,15 L70,15 L70,40', hint: 'Nét ngang gập' },
        { order: 3, path: 'M35,40 L70,40', hint: 'Nét ngang đóng' },
        { order: 4, path: 'M52,40 L52,70', hint: 'Nét sổ giữa' },
        { order: 5, path: 'M35,70 L75,70', hint: 'Nét ngang' },
        { order: 6, path: 'M52,70 Q40,80 25,95', hint: 'Nét phẩy' },
        { order: 7, path: 'M52,70 Q70,80 85,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 158, radical: '身', pinyin: 'shēn', meaningVi: 'thân (thân mình)', strokes: 7, examples: ['躺', '躬', '躲'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M70,15 Q55,20 40,25', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M40,25 L40,90', hint: 'Nét sổ trái' },
        { order: 3, path: 'M40,25 L75,25 L75,85 Q75,95 65,95', hint: 'Nét ngang gập móc' },
        { order: 4, path: 'M40,45 L75,45', hint: 'Nét ngang giữa 1' },
        { order: 5, path: 'M40,65 L75,65', hint: 'Nét ngang giữa 2' },
        { order: 6, path: 'M40,85 L75,85', hint: 'Nét ngang đóng' },
        { order: 7, path: 'M25,60 Q50,75 85,85', hint: 'Nét phẩy dài xuyên' }
      ]
    }
  },
  { 
    id: 159, radical: '車', pinyin: 'chē', meaningVi: 'xa (xe)', strokes: 7, examples: ['轮', '轴', '轻'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M25,25 L75,25', hint: 'Nét ngang trên' },
        { order: 2, path: 'M30,35 L30,65', hint: 'Nét sổ trái' },
        { order: 3, path: 'M30,35 L70,35 L70,65', hint: 'Nét ngang gập' },
        { order: 4, path: 'M30,50 L70,50', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M30,65 L70,65', hint: 'Nét ngang đóng' },
        { order: 6, path: 'M15,80 L85,80', hint: 'Nét ngang dưới dài' },
        { order: 7, path: 'M50,15 L50,95', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 160, radical: '辛', pinyin: 'xīn', meaningVi: 'tân (cay)', strokes: 7, examples: ['辜', '辟', '辣'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M50,10 Q55,10 55,20', hint: 'Nét chấm trên' },
        { order: 2, path: 'M20,30 L80,30', hint: 'Nét ngang trên dài' },
        { order: 3, path: 'M35,45 Q30,50 30,55', hint: 'Nét chấm trái' },
        { order: 4, path: 'M65,45 Q70,50 70,55', hint: 'Nét phẩy phải' },
        { order: 5, path: 'M30,65 L70,65', hint: 'Nét ngang giữa' },
        { order: 6, path: 'M15,80 L85,80', hint: 'Nét ngang dưới dài' },
        { order: 7, path: 'M50,30 L50,95', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 161, radical: '辰', pinyin: 'chén', meaningVi: 'thần (giờ thìn)', strokes: 7, examples: ['辱', '农', '蜃'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M30,20 L70,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,20 Q35,45 15,85', hint: 'Nét phẩy dài' },
        { order: 3, path: 'M25,40 L75,40', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M25,60 L70,60', hint: 'Nét ngang dưới' },
        { order: 5, path: 'M35,40 L35,60', hint: 'Nét sổ trái' },
        { order: 6, path: 'M35,60 L75,60 L75,80 Q75,90 60,90', hint: 'Nét ngang gập móc' },
        { order: 7, path: 'M50,65 Q55,75 55,85', hint: 'Nét phẩy nhỏ' }
      ]
    }
  },
  { 
    id: 162, radical: '辵', pinyin: 'chuò', meaningVi: 'sước (chợt đi chợt dừng)', strokes: 7, examples: ['边', '进', 'vây'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M50,15 Q55,15 55,25', hint: 'Nét chấm trên' },
        { order: 2, path: 'M40,30 L40,55', hint: 'Nét sổ' },
        { order: 3, path: 'M40,30 L70,30 L70,55', hint: 'Nét ngang gập' },
        { order: 4, path: 'M40,55 L70,55', hint: 'Nét ngang đóng' },
        { order: 5, path: 'M55,55 L55,85', hint: 'Nét sổ dưới' },
        { order: 6, path: 'M55,55 Q40,75 25,85', hint: 'Nét phẩy' },
        { order: 7, path: 'M30,90 Q50,90 85,95', hint: 'Nét mác dài' }
      ]
    }
  },
  { 
    id: 163, radical: '邑', pinyin: 'yì', meaningVi: 'ấp (vùng đất)', strokes: 7, examples: ['那', '邦', '郁'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M35,15 L35,40', hint: 'Nét sổ trái khẩu' },
        { order: 2, path: 'M35,15 L70,15 L70,40', hint: 'Nét ngang gập' },
        { order: 3, path: 'M35,40 L70,40', hint: 'Nét ngang đóng khẩu' },
        { order: 4, path: 'M30,55 L65,55', hint: 'Nét ngang' },
        { order: 5, path: 'M50,55 L50,80', hint: 'Nét sổ giữa' },
        { order: 6, path: 'M30,80 L70,80', hint: 'Nét ngang' },
        { order: 7, path: 'M30,55 L30,85 Q30,95 45,95', hint: 'Nét sổ gập móc' }
      ]
    }
  },
  { 
    id: 164, radical: '酉', pinyin: 'yǒu', meaningVi: 'dậu (rượu)', strokes: 7, examples: ['酒', '酸', '酿'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M25,20 L75,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M30,30 L30,85', hint: 'Nét sổ trái' },
        { order: 3, path: 'M30,30 L70,30 L70,85', hint: 'Nét ngang gập' },
        { order: 4, path: 'M40,30 Q35,50 35,75', hint: 'Nét phẩy trong' },
        { order: 5, path: 'M60,30 L60,75 L45,75', hint: 'Nét sổ gập trong' },
        { order: 6, path: 'M30,55 L70,55', hint: 'Nét ngang giữa' },
        { order: 7, path: 'M30,85 L70,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 165, radical: '釆', pinyin: 'biàn', meaningVi: 'biện (phân biệt)', strokes: 7, examples: ['采', '釉', '释'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M70,15 Q50,20 30,30', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M40,35 Q35,40 35,45', hint: 'Nét chấm trái' },
        { order: 3, path: 'M60,35 Q65,40 65,45', hint: 'Nét phẩy phải' },
        { order: 4, path: 'M25,55 L75,55', hint: 'Nét ngang' },
        { order: 5, path: 'M50,40 L50,90', hint: 'Nét sổ giữa' },
        { order: 6, path: 'M50,55 Q35,75 20,90', hint: 'Nét phẩy' },
        { order: 7, path: 'M50,55 Q65,75 80,90', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 166, radical: '里', pinyin: 'lǐ', meaningVi: 'lý (dặm)', strokes: 7, examples: ['重', '野', '量'],
    strokeOrder: {
      totalStrokes: 7,
      strokes: [
        { order: 1, path: 'M30,20 L30,60', hint: 'Nét sổ trái khẩu' },
        { order: 2, path: 'M30,20 L70,20 L70,60', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,40 L70,40', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M30,60 L70,60', hint: 'Nét ngang đóng khẩu' },
        { order: 5, path: 'M35,75 L65,75', hint: 'Nét ngang ngắn' },
        { order: 6, path: 'M15,90 L85,90', hint: 'Nét ngang dài dưới' },
        { order: 7, path: 'M50,20 L50,90', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 167, radical: '金', pinyin: 'jīn', meaningVi: 'kim (vàng, kim loại)', strokes: 8, examples: ['针', '钓', '钟'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M50,15 Q35,30 20,45', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M50,15 Q65,30 80,45', hint: 'Nét mác trên' },
        { order: 3, path: 'M35,45 L65,45', hint: 'Nét ngang trên' },
        { order: 4, path: 'M30,60 L70,60', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M50,45 L50,85', hint: 'Nét sổ giữa' },
        { order: 6, path: 'M35,75 Q30,80 30,85', hint: 'Nét chấm trái' },
        { order: 7, path: 'M65,75 Q70,80 70,85', hint: 'Nét chấm phải' },
        { order: 8, path: 'M20,90 L80,90', hint: 'Nét ngang đóng dài' }
      ]
    }
  },
  { 
    id: 168, radical: '長', pinyin: 'cháng', meaningVi: 'trường (dài)', strokes: 8, examples: ['镸', '肆', '長'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M30,20 L60,20', hint: 'Nét ngang' },
        { order: 2, path: 'M30,20 L30,60', hint: 'Nét sổ trái' },
        { order: 3, path: 'M30,35 L55,35', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M30,50 L55,50', hint: 'Nét ngang giữa 2' },
        { order: 5, path: 'M30,10 L30,90', hint: 'Nét sổ dài' },
        { order: 6, path: 'M30,65 L85,65', hint: 'Nét ngang dài' },
        { order: 7, path: 'M60,65 Q50,80 35,95', hint: 'Nét phẩy' },
        { order: 8, path: 'M55,70 Q75,85 95,95', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 169, radical: '門', pinyin: 'mén', meaningVi: 'môn (cửa)', strokes: 8, examples: ['问', '闲', '闭'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M25,15 L25,90', hint: 'Nét sổ trái dài' },
        { order: 2, path: 'M30,15 Q35,15 35,25', hint: 'Nét chấm trên trái' },
        { order: 3, path: 'M25,35 L50,35 L50,55', hint: 'Nét ngang gập trái' },
        { order: 4, path: 'M25,55 L50,55', hint: 'Nét ngang đóng trái' },
        { order: 5, path: 'M60,15 L60,35', hint: 'Nét sổ phải ngắn' },
        { order: 6, path: 'M60,15 L85,15 L85,90 Q85,95 75,95', hint: 'Nét ngang gập móc phải' },
        { order: 7, path: 'M60,35 L85,35', hint: 'Nét ngang giữa phải' },
        { order: 8, path: 'M60,55 L85,55', hint: 'Nét ngang đóng phải' }
      ]
    }
  },
  { 
    id: 170, radical: '阜', pinyin: 'fù', meaningVi: 'phụ (núi đất)', strokes: 8, examples: ['阿', '阻', '院'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M65,15 Q50,20 35,25', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M40,25 L40,95', hint: 'Nét sổ trái' },
        { order: 3, path: 'M40,25 L75,25 L65,45', hint: 'Nét ngang gập 1' },
        { order: 4, path: 'M40,45 L65,45', hint: 'Nét ngang 1' },
        { order: 5, path: 'M40,45 L75,45 L65,65', hint: 'Nét ngang gập 2' },
        { order: 6, path: 'M40,65 L65,65', hint: 'Nét ngang 2' },
        { order: 7, path: 'M40,80 L65,80', hint: 'Nét ngang 3' },
        { order: 8, path: 'M40,95 L65,95', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 171, radical: '隶', pinyin: 'dài', meaningVi: 'đãi (kịp đến)', strokes: 8, examples: ['隶', '隶'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M65,15 Q50,20 35,25', hint: 'Nét phẩy' },
        { order: 2, path: 'M35,25 L75,25 L45,45', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,45 L80,45', hint: 'Nét ngang' },
        { order: 4, path: 'M50,25 L50,85 Q50,95 40,90', hint: 'Nét sổ móc' },
        { order: 5, path: 'M35,55 Q30,60 30,65', hint: 'Nét phẩy trái trên' },
        { order: 6, path: 'M35,75 Q30,80 30,85', hint: 'Nét chấm trái dưới' },
        { order: 7, path: 'M65,55 Q70,60 70,65', hint: 'Nét phẩy phải trên' },
        { order: 8, path: 'M65,75 Q70,80 70,85', hint: 'Nét chấm phải dưới' }
      ]
    }
  },
  { 
    id: 172, radical: '隹', pinyin: 'zhuī', meaningVi: 'truy (chim đuôi ngắn)', strokes: 8, examples: ['雅', '集', '难'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M45,15 Q35,25 25,35', hint: 'Nét phẩy trái' },
        { order: 2, path: 'M25,35 L25,90', hint: 'Nét sổ trái' },
        { order: 3, path: 'M55,15 Q60,15 60,25', hint: 'Nét chấm trên' },
        { order: 4, path: 'M25,35 L80,35', hint: 'Nét ngang trên' },
        { order: 5, path: 'M55,35 L55,90', hint: 'Nét sổ phải' },
        { order: 6, path: 'M55,52 L80,52', hint: 'Nét ngang giữa 1' },
        { order: 7, path: 'M55,70 L80,70', hint: 'Nét ngang giữa 2' },
        { order: 8, path: 'M25,90 L80,90', hint: 'Nét ngang dưới' }
      ]
    }
  },
  { 
    id: 173, radical: '雨', pinyin: 'yǔ', meaningVi: 'vũ (mưa)', strokes: 8, examples: ['雪', '雷', '露'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M20,20 L80,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M25,20 L25,65', hint: 'Nét sổ trái' },
        { order: 3, path: 'M25,20 L75,20 L75,65 Q75,75 65,75', hint: 'Nét ngang gập móc' },
        { order: 4, path: 'M50,20 L50,90', hint: 'Nét sổ giữa' },
        { order: 5, path: 'M35,35 Q30,40 30,45', hint: 'Nét chấm trái 1' },
        { order: 6, path: 'M35,55 Q30,60 30,65', hint: 'Nét chấm trái 2' },
        { order: 7, path: 'M65,35 Q70,40 70,45', hint: 'Nét chấm phải 1' },
        { order: 8, path: 'M65,55 Q70,60 70,65', hint: 'Nét chấm phải 2' }
      ]
    }
  },
  { 
    id: 174, radical: '靑', pinyin: 'qīng', meaningVi: 'thanh (xanh)', strokes: 8, examples: ['静', '靓', '靛'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M30,20 L70,20', hint: 'Nét ngang trên 1' },
        { order: 2, path: 'M50,15 L50,35', hint: 'Nét sổ giữa trên' },
        { order: 3, path: 'M25,35 L75,35', hint: 'Nét ngang trên 2' },
        { order: 4, path: 'M15,50 L85,50', hint: 'Nét ngang dài' },
        { order: 5, path: 'M35,50 L35,90', hint: 'Nét sổ trái' },
        { order: 6, path: 'M35,50 L65,50 L65,90', hint: 'Nét ngang gập' },
        { order: 7, path: 'M35,65 L65,65', hint: 'Nét ngang giữa' },
        { order: 8, path: 'M35,80 L65,80', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 175, radical: '非', pinyin: 'fēi', meaningVi: 'phi (không)', strokes: 8, examples: ['悲', '靠', '靡'],
    strokeOrder: {
      totalStrokes: 8,
      strokes: [
        { order: 1, path: 'M35,15 L35,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M15,30 L35,30', hint: 'Nét ngang trái 1' },
        { order: 3, path: 'M15,50 L35,50', hint: 'Nét ngang trái 2' },
        { order: 4, path: 'M15,70 L35,70', hint: 'Nét ngang trái 3' },
        { order: 5, path: 'M65,15 L65,85', hint: 'Nét sổ phải' },
        { order: 6, path: 'M65,30 L85,30', hint: 'Nét ngang phải 1' },
        { order: 7, path: 'M65,50 L85,50', hint: 'Nét ngang phải 2' },
        { order: 8, path: 'M65,70 L85,70', hint: 'Nét ngang phải 3' }
      ]
    }
  },
  { 
    id: 176, radical: '面', pinyin: 'miàn', meaningVi: 'diện (mặt)', strokes: 9, examples: ['靥', '腼', '靥'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M25,15 L75,15', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,15 Q40,25 35,35', hint: 'Nét phẩy' },
        { order: 3, path: 'M25,35 L25,90', hint: 'Nét sổ trái' },
        { order: 4, path: 'M25,35 L75,35 L75,90', hint: 'Nét ngang gập' },
        { order: 5, path: 'M25,55 L75,55', hint: 'Nét ngang giữa 1' },
        { order: 6, path: 'M25,75 L75,75', hint: 'Nét ngang giữa 2' },
        { order: 7, path: 'M40,35 L40,75', hint: 'Nét sổ trong 1' },
        { order: 8, path: 'M60,35 L60,75', hint: 'Nét sổ trong 2' },
        { order: 9, path: 'M25,90 L75,90', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 177, radical: '革', pinyin: 'gé', meaningVi: 'cách (da thuộc)', strokes: 9, examples: ['鞋', '鞭', '鞍'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M30,20 L70,20', hint: 'Nét ngang' },
        { order: 2, path: 'M40,15 L40,35', hint: 'Nét sổ trái' },
        { order: 3, path: 'M60,15 L60,35', hint: 'Nét sổ phải' },
        { order: 4, path: 'M20,35 L80,35', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M35,35 L35,60', hint: 'Nét sổ trái khẩu' },
        { order: 6, path: 'M35,35 L65,35 L65,60', hint: 'Nét ngang gập' },
        { order: 7, path: 'M35,60 L65,60', hint: 'Nét ngang đóng khẩu' },
        { order: 8, path: 'M50,35 L50,95', hint: 'Nét sổ giữa dài' },
        { order: 9, path: 'M15,85 L85,85', hint: 'Nét ngang dưới dài' }
      ]
    }
  },
  { 
    id: 178, radical: '韋', pinyin: 'wéi', meaningVi: 'vi (da mềm)', strokes: 9, examples: ['韧', '韩', '韬'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M35,20 L65,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,15 L50,30', hint: 'Nét sổ giữa trên' },
        { order: 3, path: 'M25,30 L75,30', hint: 'Nét ngang trên 2' },
        { order: 4, path: 'M35,30 L35,55', hint: 'Nét sổ trái khẩu' },
        { order: 5, path: 'M35,30 L65,30 L65,55', hint: 'Nét ngang gập' },
        { order: 6, path: 'M35,45 L65,45', hint: 'Nét ngang giữa khẩu' },
        { order: 7, path: 'M35,55 L65,55', hint: 'Nét ngang đóng khẩu' },
        { order: 8, path: 'M20,80 L80,80', hint: 'Nét ngang dưới dài' },
        { order: 9, path: 'M50,55 L50,95', hint: 'Nét sổ giữa dài' }
      ]
    }
  },
  { 
    id: 179, radical: '韭', pinyin: 'jiǔ', meaningVi: 'cửu (rau hẹ)', strokes: 9, examples: ['韭', '齑', '韱'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M30,15 L30,85', hint: 'Nét sổ trái' },
        { order: 2, path: 'M50,15 L50,85', hint: 'Nét sổ giữa' },
        { order: 3, path: 'M70,15 L70,85', hint: 'Nét sổ phải' },
        { order: 4, path: 'M30,25 L70,25', hint: 'Nét ngang 1' },
        { order: 5, path: 'M30,40 L70,40', hint: 'Nét ngang 2' },
        { order: 6, path: 'M30,55 L70,55', hint: 'Nét ngang 3' },
        { order: 7, path: 'M30,70 L70,70', hint: 'Nét ngang 4' },
        { order: 8, path: 'M30,85 L70,85', hint: 'Nét ngang 5' },
        { order: 9, path: 'M15,95 L85,95', hint: 'Nét ngang đóng dài' }
      ]
    }
  },
  { 
    id: 180, radical: '音', pinyin: 'yīn', meaningVi: 'âm (âm thanh)', strokes: 9, examples: ['响', '韵', '韶'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M50,10 Q55,10 55,20', hint: 'Nét chấm trên' },
        { order: 2, path: 'M20,30 L80,30', hint: 'Nét ngang dài' },
        { order: 3, path: 'M35,40 Q30,45 30,50', hint: 'Nét chấm trái' },
        { order: 4, path: 'M65,40 Q70,45 70,50', hint: 'Nét phẩy phải' },
        { order: 5, path: 'M25,55 L75,55', hint: 'Nét ngang giữa' },
        { order: 6, path: 'M35,65 L35,90', hint: 'Nét sổ trái khẩu' },
        { order: 7, path: 'M35,65 L65,65 L65,90', hint: 'Nét ngang gập' },
        { order: 8, path: 'M35,78 L65,78', hint: 'Nét ngang giữa khẩu' },
        { order: 9, path: 'M35,90 L65,90', hint: 'Nét ngang đóng khẩu' }
      ]
    }
  },
  { 
    id: 181, radical: '頁', pinyin: 'yè', meaningVi: 'hiệt (đầu, trang giấy)', strokes: 9, examples: ['顶', '顷', '项'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M25,20 L75,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,20 Q40,30 30,40', hint: 'Nét phẩy' },
        { order: 3, path: 'M35,40 L35,80', hint: 'Nét sổ trái' },
        { order: 4, path: 'M35,40 L65,40 L65,80', hint: 'Nét ngang gập' },
        { order: 5, path: 'M35,53 L65,53', hint: 'Nét ngang giữa 1' },
        { order: 6, path: 'M35,66 L65,66', hint: 'Nét ngang giữa 2' },
        { order: 7, path: 'M35,80 L65,80', hint: 'Nét ngang đóng' },
        { order: 8, path: 'M40,80 Q30,90 20,95', hint: 'Nét phẩy dưới trái' },
        { order: 9, path: 'M60,80 Q70,90 80,95', hint: 'Nét chấm dưới phải' }
      ]
    }
  },
  { 
    id: 182, radical: '風', pinyin: 'fēng', meaningVi: 'phong (gió)', strokes: 9, examples: ['飄', '颯', '颶'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M30,15 Q25,50 15,90', hint: 'Nét phẩy ngoài trái' },
        { order: 2, path: 'M30,15 L80,15 L85,90 Q85,95 75,90', hint: 'Nét ngang gập móc ngoài' },
        { order: 3, path: 'M40,35 L40,65', hint: 'Nét sổ trong' },
        { order: 4, path: 'M40,35 L70,35 L70,65', hint: 'Nét ngang gập trong' },
        { order: 5, path: 'M40,50 L70,50', hint: 'Nét ngang giữa trong' },
        { order: 6, path: 'M40,65 L70,65', hint: 'Nét ngang đóng trong' },
        { order: 7, path: 'M55,65 L55,85', hint: 'Nét sổ dưới trong' },
        { order: 8, path: 'M35,85 Q40,85 45,85', hint: 'Nét chấm trái trong' },
        { order: 9, path: 'M65,85 Q70,85 75,85', hint: 'Nét chấm phải trong' }
      ]
    }
  },
  { 
    id: 183, radical: '飛', pinyin: 'fēi', meaningVi: 'phi (bay)', strokes: 9, examples: ['飛', '翻', '翼'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M50,15 L85,15 L65,45 Q65,55 55,50', hint: 'Nét ngang gập móc trên' },
        { order: 2, path: 'M65,25 Q75,25 75,35', hint: 'Nét phẩy phải 1' },
        { order: 3, path: 'M60,35 Q70,35 70,45', hint: 'Nét phẩy phải 2' },
        { order: 4, path: 'M15,45 L45,45 L35,85 Q35,95 25,90', hint: 'Nét ngang gập móc dưới' },
        { order: 5, path: 'M25,55 Q15,55 15,65', hint: 'Nét phẩy trái 1' },
        { order: 6, path: 'M30,65 Q20,65 20,75', hint: 'Nét phẩy trái 2' },
        { order: 7, path: 'M45,20 Q40,35 35,50', hint: 'Nét phẩy giữa' },
        { order: 8, path: 'M40,60 L75,60 L65,85', hint: 'Nét ngang gập giữa' },
        { order: 9, path: 'M55,50 L55,95', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 184, radical: '食', pinyin: 'shí', meaningVi: 'thực (ăn)', strokes: 9, examples: ['飯', '飲', '飽'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M50,15 Q35,30 20,45', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M50,15 Q65,30 80,45', hint: 'Nét mác trên' },
        { order: 3, path: 'M35,45 L65,45', hint: 'Nét ngang ngắn' },
        { order: 4, path: 'M30,60 L75,60', hint: 'Nét ngang dài' },
        { order: 5, path: 'M40,60 L40,85', hint: 'Nét sổ trái' },
        { order: 6, path: 'M40,60 L70,60 L70,85', hint: 'Nét ngang gập' },
        { order: 7, path: 'M40,73 L70,73', hint: 'Nét ngang giữa' },
        { order: 8, path: 'M40,85 L70,85', hint: 'Nét ngang đóng' },
        { order: 9, path: 'M55,85 Q65,90 75,95', hint: 'Nét chấm phải' }
      ]
    }
  },
  { 
    id: 185, radical: '首', pinyin: 'shǒu', meaningVi: 'thủ (đầu)', strokes: 9, examples: ['首', '馗', '馘'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M35,15 Q30,25 30,30', hint: 'Nét chấm trái trên' },
        { order: 2, path: 'M65,15 Q70,25 70,30', hint: 'Nét phẩy phải trên' },
        { order: 3, path: 'M20,35 L80,35', hint: 'Nét ngang dài' },
        { order: 4, path: 'M40,45 Q35,55 30,65', hint: 'Nét phẩy trái' },
        { order: 5, path: 'M40,45 L70,45', hint: 'Nét ngang gập' },
        { order: 6, path: 'M40,45 L40,85', hint: 'Nét sổ trái khẩu' },
        { order: 7, path: 'M40,65 L70,65', hint: 'Nét ngang giữa 1' },
        { order: 8, path: 'M40,75 L70,75', hint: 'Nét ngang giữa 2' },
        { order: 9, path: 'M40,85 L70,85', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 186, radical: '香', pinyin: 'xiāng', meaningVi: 'hương (thơm)', strokes: 9, examples: ['馨', '馥', '馞'],
    strokeOrder: {
      totalStrokes: 9,
      strokes: [
        { order: 1, path: 'M70,15 Q50,20 30,25', hint: 'Nét phẩy nằm' },
        { order: 2, path: 'M25,40 L75,40', hint: 'Nét ngang' },
        { order: 3, path: 'M50,25 L50,55', hint: 'Nét sổ' },
        { order: 4, path: 'M50,40 Q40,50 25,60', hint: 'Nét phẩy trái' },
        { order: 5, path: 'M50,40 Q60,50 75,60', hint: 'Nét mác' },
        { order: 6, path: 'M35,65 L35,90', hint: 'Nét sổ trái nhật' },
        { order: 7, path: 'M35,65 L65,65 L65,90', hint: 'Nét ngang gập' },
        { order: 8, path: 'M35,78 L65,78', hint: 'Nét ngang giữa' },
        { order: 9, path: 'M35,90 L65,90', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 187, radical: '馬', pinyin: 'mǎ', meaningVi: 'mã (con ngựa)', strokes: 10, examples: ['馭', '馳', '驅'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M30,15 L30,45', hint: 'Nét sổ trái trên' },
        { order: 2, path: 'M30,15 L70,15 L70,45', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,30 L70,30', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M30,45 L70,45', hint: 'Nét ngang giữa 2' },
        { order: 5, path: 'M50,15 L50,45', hint: 'Nét sổ giữa' },
        { order: 6, path: 'M25,60 L25,85 Q25,95 85,95', hint: 'Nét sổ gập ngang' },
        { order: 7, path: 'M25,60 L80,60 L85,85 Q85,95 75,95', hint: 'Nét ngang gập móc' },
        { order: 8, path: 'M35,75 Q40,75 40,85', hint: 'Nét chấm 1' },
        { order: 9, path: 'M50,75 Q55,75 55,85', hint: 'Nét chấm 2' },
        { order: 10, path: 'M65,75 Q70,75 70,85', hint: 'Nét chấm 3' }
      ]
    }
  },
  { 
    id: 188, radical: '骨', pinyin: 'gǔ', meaningVi: 'cốt (xương)', strokes: 10, examples: ['骷', '骼', '髓'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M35,15 L35,35', hint: 'Nét sổ trái trên' },
        { order: 2, path: 'M35,15 L70,15 L70,35', hint: 'Nét ngang gập trên' },
        { order: 3, path: 'M45,25 Q40,30 35,35', hint: 'Nét phẩy trong' },
        { order: 4, path: 'M50,25 L65,25 L60,35', hint: 'Nét ngang gập trong' },
        { order: 5, path: 'M30,45 L30,95', hint: 'Nét sổ trái dưới' },
        { order: 6, path: 'M30,45 L75,45 L75,95 Q75,100 65,100', hint: 'Nét ngang gập móc dưới' },
        { order: 7, path: 'M45,45 L45,65', hint: 'Nét sổ trong dưới' },
        { order: 8, path: 'M45,45 L65,45 L65,65', hint: 'Nét ngang gập trong dưới' },
        { order: 9, path: 'M45,65 L65,65', hint: 'Nét ngang giữa' },
        { order: 10, path: 'M45,78 L65,78', hint: 'Nét ngang đóng' }
      ]
    }
  },
  { 
    id: 189, radical: '高', pinyin: 'gāo', meaningVi: 'cao (cao)', strokes: 10, examples: ['高', '敲', '高'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M50,10 Q55,10 55,20', hint: 'Nét chấm trên cùng' },
        { order: 2, path: 'M25,25 L75,25', hint: 'Nét ngang' },
        { order: 3, path: 'M40,25 L40,40', hint: 'Nét sổ trái trên' },
        { order: 4, path: 'M40,25 L65,25 L65,40', hint: 'Nét ngang gập' },
        { order: 5, path: 'M40,40 L65,40', hint: 'Nét ngang đóng' },
        { order: 6, path: 'M30,50 Q30,65 20,80', hint: 'Nét phẩy trái' },
        { order: 7, path: 'M30,50 L75,50 L80,80 Q80,85 70,85', hint: 'Nét ngang gập móc' },
        { order: 8, path: 'M45,65 L45,85', hint: 'Nét sổ trái khẩu dưới' },
        { order: 9, path: 'M45,65 L65,65 L65,85', hint: 'Nét ngang gập khẩu' },
        { order: 10, path: 'M45,85 L65,85', hint: 'Nét ngang đóng khẩu' }
      ]
    }
  },
  { 
    id: 190, radical: '髟', pinyin: 'biāo', meaningVi: 'bưu (tóc dài)', strokes: 10, examples: ['鬢', '髦', '髯'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M25,20 L75,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,10 L50,45', hint: 'Nét sổ giữa' },
        { order: 3, path: 'M30,32 L70,32', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M25,45 L75,45', hint: 'Nét ngang giữa 2' },
        { order: 5, path: 'M50,45 Q40,65 20,85', hint: 'Nét phẩy trái dài' },
        { order: 6, path: 'M60,35 Q55,45 50,55', hint: 'Nét phẩy ngắn 1' },
        { order: 7, path: 'M65,45 Q60,55 55,65', hint: 'Nét phẩy ngắn 2' },
        { order: 8, path: 'M70,55 Q65,65 60,75', hint: 'Nét phẩy ngắn 3' },
        { order: 9, path: 'M70,25 Q75,35 80,45', hint: 'Nét mác/phẩy phải 1' },
        { order: 10, path: 'M75,35 Q80,45 85,55', hint: 'Nét mác/phẩy phải 2' }
      ]
    }
  },
  { 
    id: 191, radical: '鬥', pinyin: 'dòu', meaningVi: 'đấu (đấu nhau)', strokes: 10, examples: ['鬧', '鬮', '鬪'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M25,15 L25,45', hint: 'Nét sổ trái ngoài' },
        { order: 2, path: 'M15,25 L25,25', hint: 'Nét ngang trái trên' },
        { order: 3, path: 'M15,35 L25,35', hint: 'Nét ngang trái giữa' },
        { order: 4, path: 'M75,15 L75,45', hint: 'Nét sổ phải ngoài' },
        { order: 5, path: 'M75,25 L85,25', hint: 'Nét ngang phải trên' },
        { order: 6, path: 'M75,35 L85,35', hint: 'Nét ngang phải giữa' },
        { order: 7, path: 'M35,15 L35,90', hint: 'Nét sổ trái trong' },
        { order: 8, path: 'M35,15 L50,15 L50,45', hint: 'Nét ngang gập trái' },
        { order: 9, path: 'M65,15 L65,90', hint: 'Nét sổ phải trong' },
        { order: 10, path: 'M50,15 L65,15 L65,45', hint: 'Nét ngang gập phải' }
      ]
    }
  },
  { 
    id: 192, radical: '鬯', pinyin: 'chàng', meaningVi: 'sưởng (rượu tế)', strokes: 10, examples: ['鬯', '鬯'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M55,15 Q45,20 35,25', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M25,35 L75,35', hint: 'Nét ngang' },
        { order: 3, path: 'M35,35 L35,65', hint: 'Nét sổ trái' },
        { order: 4, path: 'M35,35 L65,35 L65,65', hint: 'Nét ngang gập' },
        { order: 5, path: 'M35,65 L65,65', hint: 'Nét ngang đóng' },
        { order: 6, path: 'M45,65 L45,90', hint: 'Nét sổ trái dưới' },
        { order: 7, path: 'M55,65 L55,90', hint: 'Nét sổ phải dưới' },
        { order: 8, path: 'M30,75 Q35,75 35,80', hint: 'Nét chấm 1' },
        { order: 9, path: 'M50,75 Q55,75 55,80', hint: 'Nét chấm 2' },
        { order: 10, path: 'M70,75 Q75,75 75,80', hint: 'Nét chấm 3' }
      ]
    }
  },
  { 
    id: 193, radical: '鬲', pinyin: 'lì', meaningVi: 'cách (cái nồi)', strokes: 10, examples: ['融', '鬻', '鬶'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M25,20 L75,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M35,30 L35,50', hint: 'Nét sổ trái khẩu' },
        { order: 3, path: 'M35,30 L65,30 L65,50', hint: 'Nét ngang gập' },
        { order: 4, path: 'M35,50 L65,50', hint: 'Nét ngang đóng khẩu' },
        { order: 5, path: 'M30,60 L30,85', hint: 'Nét sổ trái khung' },
        { order: 6, path: 'M30,60 L70,60 L70,85', hint: 'Nét ngang gập' },
        { order: 7, path: 'M30,75 L70,75', hint: 'Nét ngang giữa' },
        { order: 8, path: 'M40,85 Q35,95 30,95', hint: 'Nét phẩy trái dưới' },
        { order: 9, path: 'M60,85 Q65,95 70,95', hint: 'Nét mác/phẩy phải dưới' },
        { order: 10, path: 'M50,60 L50,90', hint: 'Nét sổ giữa' }
      ]
    }
  },
  { 
    id: 194, radical: '鬼', pinyin: 'guǐ', meaningVi: 'quỷ (con quỷ)', strokes: 10, examples: ['魂', '魁', '魄'],
    strokeOrder: {
      totalStrokes: 10,
      strokes: [
        { order: 1, path: 'M50,15 Q45,20 40,30', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M30,30 L30,55', hint: 'Nét sổ trái khẩu' },
        { order: 3, path: 'M30,30 L70,30 L70,55', hint: 'Nét ngang gập' },
        { order: 4, path: 'M30,55 L70,55', hint: 'Nét ngang đóng' },
        { order: 5, path: 'M50,30 L50,75', hint: 'Nét sổ giữa' },
        { order: 6, path: 'M30,75 L75,75 L80,95 Q80,100 70,100', hint: 'Nét ngang gập móc' },
        { order: 7, path: 'M40,85 Q30,90 20,95', hint: 'Nét phẩy trái' },
        { order: 8, path: 'M60,80 Q70,85 85,90', hint: 'Nét phẩy/móc' },
        { order: 9, path: 'M60,60 Q65,60 65,70', hint: 'Nét chấm 1' },
        { order: 10, path: 'M85,65 Q90,65 90,75', hint: 'Nét chấm 2' }
      ]
    }
  },
  { 
    id: 195, radical: '魚', pinyin: 'yú', meaningVi: 'ngư (con cá)', strokes: 11, examples: ['鮮', '鯉', '鯊'],
    strokeOrder: {
      totalStrokes: 11,
      strokes: [
        { order: 1, path: 'M50,10 Q45,15 40,20', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M40,20 L75,20 L65,40', hint: 'Nét ngang gập' },
        { order: 3, path: 'M30,35 L30,65', hint: 'Nét sổ trái' },
        { order: 4, path: 'M30,35 L80,35 L80,65', hint: 'Nét ngang gập' },
        { order: 5, path: 'M30,50 L80,50', hint: 'Nét ngang giữa 1' },
        { order: 6, path: 'M30,65 L80,65', hint: 'Nét ngang giữa 2' },
        { order: 7, path: 'M55,35 L55,65', hint: 'Nét sổ giữa' },
        { order: 8, path: 'M25,80 L25,95 Q25,100 85,100', hint: 'Nét sổ gập ngang' },
        { order: 9, path: 'M25,80 L80,80 L85,95 Q85,100 75,100', hint: 'Nét ngang gập móc' },
        { order: 10, path: 'M40,90 Q45,90 45,95', hint: 'Nét chấm 1' },
        { order: 11, path: 'M65,90 Q70,90 70,95', hint: 'Nét chấm 2' }
      ]
    }
  },
  { 
    id: 196, radical: '鳥', pinyin: 'niǎo', meaningVi: 'điểu (con chim)', strokes: 11, examples: ['鴨', '鳴', '鴻'],
    strokeOrder: {
      totalStrokes: 11,
      strokes: [
        { order: 1, path: 'M50,10 Q45,15 40,20', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M35,20 L35,45', hint: 'Nét sổ trái trên' },
        { order: 3, path: 'M35,20 L75,20 L70,45', hint: 'Nét ngang gập' },
        { order: 4, path: 'M35,32 L72,32', hint: 'Nét ngang giữa 1' },
        { order: 5, path: 'M35,45 L70,45', hint: 'Nét ngang giữa 2' },
        { order: 6, path: 'M30,60 L30,85 Q30,95 85,95', hint: 'Nét sổ gập ngang' },
        { order: 7, path: 'M30,60 L80,60 L85,85 Q85,95 75,95', hint: 'Nét ngang gập móc' },
        { order: 8, path: 'M55,20 L55,45', hint: 'Nét sổ giữa' },
        { order: 9, path: 'M40,75 Q45,75 45,85', hint: 'Nét chấm 1' },
        { order: 10, path: 'M55,75 Q60,75 60,85', hint: 'Nét chấm 2' },
        { order: 11, path: 'M70,75 Q75,75 75,85', hint: 'Nét chấm 3' }
      ]
    }
  },
  { 
    id: 197, radical: '鹵', pinyin: 'lǔ', meaningVi: 'lỗ (đất mặn)', strokes: 11, examples: ['鹽', '鹼', '鹹'],
    strokeOrder: {
      totalStrokes: 11,
      strokes: [
        { order: 1, path: 'M25,15 L25,90', hint: 'Nét sổ trái' },
        { order: 2, path: 'M25,15 L80,15 L80,90', hint: 'Nét ngang gập' },
        { order: 3, path: 'M25,35 L80,35', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M45,35 L45,65', hint: 'Nét sổ nhỏ 1' },
        { order: 5, path: 'M60,35 L60,65', hint: 'Nét sổ nhỏ 2' },
        { order: 6, path: 'M35,50 Q40,50 40,55', hint: 'Nét chấm 1' },
        { order: 7, path: 'M35,70 Q40,70 40,75', hint: 'Nét chấm 2' },
        { order: 8, path: 'M70,50 Q65,50 65,55', hint: 'Nét chấm 3' },
        { order: 9, path: 'M70,70 Q65,70 65,75', hint: 'Nét chấm 4' },
        { order: 10, path: 'M25,90 L80,90', hint: 'Nét ngang đóng' },
        { order: 11, path: 'M52,15 L52,35', hint: 'Nét sổ trên cùng' }
      ]
    }
  },
  { 
    id: 198, radical: '鹿', pinyin: 'lù', meaningVi: 'lộc (con hươu)', strokes: 11, examples: ['麒', '麟', '麝'],
    strokeOrder: {
      totalStrokes: 11,
      strokes: [
        { order: 1, path: 'M50,10 Q55,10 55,20', hint: 'Nét chấm trên cùng' },
        { order: 2, path: 'M25,25 L80,25', hint: 'Nét ngang' },
        { order: 3, path: 'M30,25 Q30,55 15,85', hint: 'Nét phẩy trái' },
        { order: 4, path: 'M35,35 L35,65', hint: 'Nét sổ trái khung' },
        { order: 5, path: 'M35,35 L75,35 L75,65', hint: 'Nét ngang gập' },
        { order: 6, path: 'M52,35 L52,65', hint: 'Nét sổ giữa' },
        { order: 7, path: 'M35,50 L75,50', hint: 'Nét ngang giữa' },
        { order: 8, path: 'M35,65 L75,65', hint: 'Nét ngang đóng' },
        { order: 9, path: 'M40,75 Q30,85 20,95', hint: 'Nét phẩy dưới' },
        { order: 10, path: 'M60,75 L60,90 Q60,100 75,95', hint: 'Nét sổ gập móc' },
        { order: 11, path: 'M50,80 Q55,80 55,90', hint: 'Nét chấm dưới' }
      ]
    }
  },
  { 
    id: 199, radical: '麥', pinyin: 'mài', meaningVi: 'mạch (lúa mạch)', strokes: 11, examples: ['麵', '麩', '麴'],
    strokeOrder: {
      totalStrokes: 11,
      strokes: [
        { order: 1, path: 'M25,20 L75,20', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,10 L50,35', hint: 'Nét sổ giữa trên' },
        { order: 3, path: 'M30,35 L70,35', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M25,50 L75,50', hint: 'Nét ngang giữa 2' },
        { order: 5, path: 'M40,50 L40,75', hint: 'Nét sổ trái dưới' },
        { order: 6, path: 'M40,50 L65,50 L65,75', hint: 'Nét ngang gập' },
        { order: 7, path: 'M40,65 L65,65', hint: 'Nét ngang đóng' },
        { order: 8, path: 'M50,20 L50,85', hint: 'Nét sổ giữa dài' },
        { order: 9, path: 'M25,85 L85,85', hint: 'Nét ngang dưới' },
        { order: 10, path: 'M45,85 Q35,95 20,100', hint: 'Nét phẩy' },
        { order: 11, path: 'M55,85 Q70,95 85,100', hint: 'Nét mác' }
      ]
    }
  },
  { 
    id: 200, radical: '麻', pinyin: 'má', meaningVi: 'ma (cây gai)', strokes: 11, examples: ['磨', '魔', '靡'],
    strokeOrder: {
      totalStrokes: 11,
      strokes: [
        { order: 1, path: 'M50,10 Q55,10 55,20', hint: 'Nét chấm trên cùng' },
        { order: 2, path: 'M20,25 L85,25', hint: 'Nét ngang' },
        { order: 3, path: 'M30,25 Q30,55 15,95', hint: 'Nét phẩy trái' },
        { order: 4, path: 'M40,40 L40,65', hint: 'Nét sổ trái 1' },
        { order: 5, path: 'M30,55 L50,55', hint: 'Nét ngang 1' },
        { order: 6, path: 'M40,40 Q35,65 30,80', hint: 'Nét phẩy 1' },
        { order: 7, path: 'M40,55 Q45,65 50,80', hint: 'Nét mác 1' },
        { order: 8, path: 'M70,40 L70,65', hint: 'Nét sổ trái 2' },
        { order: 9, path: 'M60,55 L85,55', hint: 'Nét ngang 2' },
        { order: 10, path: 'M70,40 Q65,65 60,80', hint: 'Nét phẩy 2' },
        { order: 11, path: 'M70,55 Q75,65 85,80', hint: 'Nét mác 2' }
      ]
    }
  },
  { 
    id: 201, radical: '黃', pinyin: 'huáng', meaningVi: 'hoàng (vàng)', strokes: 12, examples: ['黃', '黌', '黇'],
    strokeOrder: {
      totalStrokes: 12,
      strokes: [
        { order: 1, path: 'M30,15 L70,15', hint: 'Nét ngang trên cùng' },
        { order: 2, path: 'M40,10 L40,25', hint: 'Nét sổ trái trên' },
        { order: 3, path: 'M60,10 L60,25', hint: 'Nét sổ phải trên' },
        { order: 4, path: 'M20,25 L80,25', hint: 'Nét ngang' },
        { order: 5, path: 'M35,25 L35,50', hint: 'Nét sổ trái khẩu' },
        { order: 6, path: 'M35,25 L65,25 L65,50', hint: 'Nét ngang gập' },
        { order: 7, path: 'M35,38 L65,38', hint: 'Nét ngang giữa' },
        { order: 8, path: 'M35,50 L65,50', hint: 'Nét ngang đóng' },
        { order: 9, path: 'M50,25 L50,65', hint: 'Nét sổ giữa dài' },
        { order: 10, path: 'M25,65 L75,65', hint: 'Nét ngang dưới' },
        { order: 11, path: 'M40,65 Q30,80 20,95', hint: 'Nét phẩy trái' },
        { order: 12, path: 'M60,65 Q70,80 80,95', hint: 'Nét mác/chấm phải' }
      ]
    }
  },
  { 
    id: 202, radical: '黍', pinyin: 'shǔ', meaningVi: 'thử (lúa nếp)', strokes: 12, examples: ['黎', '黏', '黐'],
    strokeOrder: {
      totalStrokes: 12,
      strokes: [
        { order: 1, path: 'M70,10 Q50,15 30,20', hint: 'Nét phẩy trên cùng' },
        { order: 2, path: 'M25,35 L75,35', hint: 'Nét ngang' },
        { order: 3, path: 'M50,20 L50,60', hint: 'Nét sổ' },
        { order: 4, path: 'M50,35 Q40,50 25,60', hint: 'Nét phẩy trái' },
        { order: 5, path: 'M50,35 Q60,50 75,60', hint: 'Nét mác' },
        { order: 6, path: 'M35,70 Q30,80 30,90', hint: 'Nét phẩy trái nhỏ' },
        { order: 7, path: 'M20,80 L45,80', hint: 'Nét ngang trái' },
        { order: 8, path: 'M40,70 L40,95', hint: 'Nét sổ hất' },
        { order: 9, path: 'M65,70 Q70,80 70,90', hint: 'Nét phẩy phải nhỏ' },
        { order: 10, path: 'M55,80 L80,80', hint: 'Nét ngang phải' },
        { order: 11, path: 'M75,70 L75,95 Q75,100 65,95', hint: 'Nét sổ móc' },
        { order: 12, path: 'M50,10 L50,20', hint: 'Nét sổ ngắn trên cùng' }
      ]
    }
  },
  { 
    id: 203, radical: '黑', pinyin: 'hēi', meaningVi: 'hắc (đen)', strokes: 12, examples: ['墨', '默', '黛'],
    strokeOrder: {
      totalStrokes: 12,
      strokes: [
        { order: 1, path: 'M35,15 L65,15', hint: 'Nét ngang trên cùng' },
        { order: 2, path: 'M50,10 L50,25', hint: 'Nét sổ giữa trên' },
        { order: 3, path: 'M25,25 L75,25', hint: 'Nét ngang thứ 2' },
        { order: 4, path: 'M35,25 L35,50', hint: 'Nét sổ trái khẩu' },
        { order: 5, path: 'M35,25 L65,25 L65,50', hint: 'Nét ngang gập' },
        { order: 6, path: 'M35,38 L65,38', hint: 'Nét ngang giữa khẩu' },
        { order: 7, path: 'M35,50 L65,50', hint: 'Nét ngang đóng khẩu' },
        { order: 8, path: 'M20,65 L80,65', hint: 'Nét ngang dài dưới' },
        { order: 9, path: 'M30,85 Q35,85 35,95', hint: 'Nét chấm 1' },
        { order: 10, path: 'M45,85 Q50,85 50,95', hint: 'Nét chấm 2' },
        { order: 11, path: 'M60,85 Q65,85 65,95', hint: 'Nét chấm 3' },
        { order: 12, path: 'M75,85 Q80,85 80,95', hint: 'Nét chấm 4' }
      ]
    }
  },
  { 
    id: 204, radical: '黹', pinyin: 'zhǐ', meaningVi: 'chỉ (thêu thùa)', strokes: 12, examples: ['黻', '黼', '黹'],
    strokeOrder: {
      totalStrokes: 12,
      strokes: [
        { order: 1, path: 'M30,15 L70,15', hint: 'Nét ngang trên' },
        { order: 2, path: 'M50,10 L50,25', hint: 'Nét sổ giữa' },
        { order: 3, path: 'M25,30 L75,30', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M35,30 L35,55', hint: 'Nét sổ trái' },
        { order: 5, path: 'M65,30 L65,55', hint: 'Nét sổ phải' },
        { order: 6, path: 'M35,42 L65,42', hint: 'Nét ngang giữa 2' },
        { order: 7, path: 'M35,55 L65,55', hint: 'Nét ngang giữa 3' },
        { order: 8, path: 'M35,70 Q30,80 20,90', hint: 'Nét phẩy trái' },
        { order: 9, path: 'M65,70 Q70,80 80,90', hint: 'Nét mác/phẩy phải' },
        { order: 10, path: 'M45,70 L55,70 L50,95', hint: 'Nét ngang phẩy' },
        { order: 11, path: 'M50,60 L50,95', hint: 'Nét sổ giữa dưới' },
        { order: 12, path: 'M20,95 L80,95', hint: 'Nét ngang dưới cùng' }
      ]
    }
  },
  { 
    id: 205, radical: '黽', pinyin: 'mǐn', meaningVi: 'mãnh (con ếch)', strokes: 13, examples: ['黽', '鼉', '鼌'],
    strokeOrder: {
      totalStrokes: 13,
      strokes: [
        { order: 1, path: 'M35,15 L35,35', hint: 'Nét sổ trái khẩu trên' },
        { order: 2, path: 'M35,15 L65,15 L65,35', hint: 'Nét ngang gập' },
        { order: 3, path: 'M35,25 L65,25', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M35,35 L65,35', hint: 'Nét ngang đóng' },
        { order: 5, path: 'M50,15 L50,35', hint: 'Nét sổ giữa trên' },
        { order: 6, path: 'M25,45 L25,85 Q25,95 85,95', hint: 'Nét sổ gập ngang dưới' },
        { order: 7, path: 'M25,45 L80,45 L85,85 Q85,95 75,95', hint: 'Nét ngang gập móc dưới' },
        { order: 8, path: 'M40,45 L40,85', hint: 'Nét sổ giữa trái' },
        { order: 9, path: 'M60,45 L60,85', hint: 'Nét sổ giữa phải' },
        { order: 10, path: 'M25,60 L80,60', hint: 'Nét ngang giữa 1' },
        { order: 11, path: 'M25,75 L80,75', hint: 'Nét ngang giữa 2' },
        { order: 12, path: 'M40,10 L50,10', hint: 'Nét ngang trên cùng ngắn' },
        { order: 13, path: 'M45,5 L45,15', hint: 'Nét sổ trên cùng cực ngắn' }
      ]
    }
  },
  { 
    id: 206, radical: '鼎', pinyin: 'dǐng', meaningVi: 'đỉnh (cái đỉnh)', strokes: 13, examples: ['鼐', '鼒', '鼎'],
    strokeOrder: {
      totalStrokes: 13,
      strokes: [
        { order: 1, path: 'M30,15 L70,15', hint: 'Nét ngang trên' },
        { order: 2, path: 'M40,10 L40,25', hint: 'Nét sổ trái trên' },
        { order: 3, path: 'M60,10 L60,25', hint: 'Nét sổ phải trên' },
        { order: 4, path: 'M50,15 L50,45', hint: 'Nét sổ giữa' },
        { order: 5, path: 'M30,30 L70,30', hint: 'Nét ngang giữa' },
        { order: 6, path: 'M35,30 L35,65', hint: 'Nét sổ trái' },
        { order: 7, path: 'M35,30 L65,30 L65,65', hint: 'Nét ngang gập' },
        { order: 8, path: 'M35,48 L65,48', hint: 'Nét ngang đóng khung' },
        { order: 9, path: 'M30,65 L30,90 Q30,95 40,90', hint: 'Nét sổ móc trái' },
        { order: 10, path: 'M70,65 L70,90 Q70,95 60,90', hint: 'Nét sổ móc phải' },
        { order: 11, path: 'M20,65 Q25,75 35,75', hint: 'Nét hất trái' },
        { order: 12, path: 'M80,65 Q75,75 65,75', hint: 'Nét phẩy/chấm phải' },
        { order: 13, path: 'M35,40 L65,40', hint: 'Nét ngang trong cùng' }
      ]
    }
  },
  { 
    id: 207, radical: '鼓', pinyin: 'gǔ', meaningVi: 'cổ (cái trống)', strokes: 13, examples: ['鼗', '鼙', '鼓'],
    strokeOrder: {
      totalStrokes: 13,
      strokes: [
        { order: 1, path: 'M15,25 L45,25', hint: 'Nét ngang trên trái' },
        { order: 2, path: 'M30,15 L30,40', hint: 'Nét sổ giữa trái' },
        { order: 3, path: 'M10,40 L50,40', hint: 'Nét ngang giữa trái' },
        { order: 4, path: 'M20,40 L20,65', hint: 'Nét sổ trái khẩu' },
        { order: 5, path: 'M20,40 L40,40 L40,65', hint: 'Nét ngang gập' },
        { order: 6, path: 'M20,65 L40,65', hint: 'Nét ngang đóng khẩu' },
        { order: 7, path: 'M15,80 Q25,80 30,75', hint: 'Nét hất trái dưới' },
        { order: 8, path: 'M60,15 L60,40', hint: 'Nét sổ phải trên' },
        { order: 9, path: 'M55,30 L85,30', hint: 'Nét ngang phải' },
        { order: 10, path: 'M80,15 Q70,45 55,75', hint: 'Nét phẩy phải' },
        { order: 11, path: 'M65,45 Q75,65 90,90', hint: 'Nét mác phải' },
        { order: 12, path: 'M30,65 L30,95', hint: 'Nét sổ hất dưới' },
        { order: 13, path: 'M40,80 Q45,80 45,90', hint: 'Nét chấm' }
      ]
    }
  },
  { 
    id: 208, radical: '鼠', pinyin: 'shǔ', meaningVi: 'thử (con chuột)', strokes: 13, examples: ['鼬', '鼹', '鼷'],
    strokeOrder: {
      totalStrokes: 13,
      strokes: [
        { order: 1, path: 'M45,10 Q40,20 35,30', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M35,30 L75,30 L65,55', hint: 'Nét ngang gập phẩy' },
        { order: 3, path: 'M30,45 L80,45', hint: 'Nét ngang giữa' },
        { order: 4, path: 'M45,30 L45,85 Q45,95 35,90', hint: 'Nét sổ móc' },
        { order: 5, path: 'M30,55 Q25,65 25,75', hint: 'Nét phẩy trái' },
        { order: 6, path: 'M60,35 L60,95', hint: 'Nét sổ phải' },
        { order: 7, path: 'M60,55 L85,55 L90,65', hint: 'Nét ngang gập' },
        { order: 8, path: 'M60,75 L85,75 L90,85', hint: 'Nét ngang gập' },
        { order: 9, path: 'M60,95 L85,95', hint: 'Nét ngang đóng' },
        { order: 10, path: 'M70,55 L70,95', hint: 'Nét sổ trong 1' },
        { order: 11, path: 'M80,55 L80,95', hint: 'Nét sổ trong 2' },
        { order: 12, path: 'M20,85 Q25,85 30,80', hint: 'Nét hất' },
        { order: 13, path: 'M52,30 L52,45', hint: 'Nét sổ ngắn' }
      ]
    }
  },
  { 
    id: 209, radical: '鼻', pinyin: 'bí', meaningVi: 'tị (mũi)', strokes: 14, examples: ['鼾', '齁', '鼽'],
    strokeOrder: {
      totalStrokes: 14,
      strokes: [
        { order: 1, path: 'M50,10 Q45,15 40,20', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M35,20 L35,40', hint: 'Nét sổ trái khẩu' },
        { order: 3, path: 'M35,20 L65,20 L65,40', hint: 'Nét ngang gập' },
        { order: 4, path: 'M35,30 L65,30', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M35,40 L65,40', hint: 'Nét ngang đóng khẩu' },
        { order: 6, path: 'M25,50 L75,50', hint: 'Nét ngang' },
        { order: 7, path: 'M40,50 L40,65', hint: 'Nét sổ trái khung' },
        { order: 8, path: 'M40,50 L60,50 L60,65', hint: 'Nét ngang gập' },
        { order: 9, path: 'M40,65 L60,65', hint: 'Nét ngang đóng khung' },
        { order: 10, path: 'M50,50 L50,65', hint: 'Nét sổ giữa khung' },
        { order: 11, path: 'M30,75 L70,75', hint: 'Nét ngang' },
        { order: 12, path: 'M50,65 L50,85', hint: 'Nét sổ giữa dưới' },
        { order: 13, path: 'M35,85 L65,85', hint: 'Nét ngang đóng' },
        { order: 14, path: 'M50,20 L50,30', hint: 'Nét sổ ngắn trên cùng' }
      ]
    }
  },
  { 
    id: 210, radical: '齊', pinyin: 'qǐ', meaningVi: 'tề (ngang nhau)', strokes: 14, examples: ['齋', '齏', '齎'],
    strokeOrder: {
      totalStrokes: 14,
      strokes: [
        { order: 1, path: 'M50,10 Q55,10 55,20', hint: 'Nét chấm trên' },
        { order: 2, path: 'M20,25 L80,25', hint: 'Nét ngang' },
        { order: 3, path: 'M40,25 L40,45', hint: 'Nét sổ trái trên' },
        { order: 4, path: 'M60,25 L60,45', hint: 'Nét sổ phải trên' },
        { order: 5, path: 'M30,45 L70,45', hint: 'Nét ngang giữa' },
        { order: 6, path: 'M25,45 Q20,65 15,85', hint: 'Nét phẩy trái' },
        { order: 7, path: 'M75,45 Q80,65 85,85', hint: 'Nét mác/phẩy phải' },
        { order: 8, path: 'M40,45 L40,85', hint: 'Nét sổ trái trong' },
        { order: 9, path: 'M60,45 L60,85', hint: 'Nét sổ phải trong' },
        { order: 10, path: 'M40,60 L60,60', hint: 'Nét ngang trong 1' },
        { order: 11, path: 'M40,75 L60,75', hint: 'Nét ngang trong 2' },
        { order: 12, path: 'M40,85 L60,85', hint: 'Nét ngang trong 3' },
        { order: 13, path: 'M35,85 Q40,85 45,95', hint: 'Nét hất trái' },
        { order: 14, path: 'M65,85 Q60,85 55,95', hint: 'Nét chấm phải' }
      ]
    }
  },
  { 
    id: 211, radical: '齒', pinyin: 'chǐ', meaningVi: 'xỉ (răng)', strokes: 15, examples: ['齡', '齙', '齦'],
    strokeOrder: {
      totalStrokes: 15,
      strokes: [
        { order: 1, path: 'M35,15 L35,40', hint: 'Nét sổ trái khung trên' },
        { order: 2, path: 'M35,15 L65,15 L65,40', hint: 'Nét ngang gập' },
        { order: 3, path: 'M35,28 L65,28', hint: 'Nét ngang giữa 1' },
        { order: 4, path: 'M35,40 L65,40', hint: 'Nét ngang giữa 2' },
        { order: 5, path: 'M50,15 L50,40', hint: 'Nét sổ giữa trên' },
        { order: 6, path: 'M25,50 L25,85 Q25,95 85,95', hint: 'Nét sổ gập ngang' },
        { order: 7, path: 'M25,50 L80,50 L85,85 Q85,95 75,95', hint: 'Nét ngang gập móc' },
        { order: 8, path: 'M40,55 L40,75', hint: 'Nét sổ trong 1' },
        { order: 9, path: 'M40,55 L55,55 L55,75', hint: 'Nét ngang gập 1' },
        { order: 10, path: 'M65,55 L65,75', hint: 'Nét sổ trong 2' },
        { order: 11, path: 'M65,55 L80,55 L80,75', hint: 'Nét ngang gập 2' },
        { order: 12, path: 'M40,75 L80,75', hint: 'Nét ngang giữa' },
        { order: 13, path: 'M30,85 Q40,85 45,85', hint: 'Nét hất' },
        { order: 14, path: 'M50,10 L50,15', hint: 'Nét sổ cực ngắn trên cùng' },
        { order: 15, path: 'M15,50 L25,50', hint: 'Nét ngang ngắn cực trái' }
      ]
    }
  },
  { 
    id: 212, radical: '龍', pinyin: 'lóng', meaningVi: 'long (rồng)', strokes: 16, examples: ['龔', '龕', '龘'],
    strokeOrder: {
      totalStrokes: 16,
      strokes: [
        { order: 1, path: 'M30,15 Q35,15 35,25', hint: 'Nét chấm trên trái' },
        { order: 2, path: 'M20,30 L45,30', hint: 'Nét ngang trên trái' },
        { order: 3, path: 'M30,30 L30,55', hint: 'Nét sổ hất trái' },
        { order: 4, path: 'M15,45 Q20,45 25,45', hint: 'Nét chấm trái' },
        { order: 5, path: 'M20,60 L45,60', hint: 'Nét ngang dưới trái' },
        { order: 6, path: 'M55,15 L55,40', hint: 'Nét sổ phải 1' },
        { order: 7, path: 'M55,15 L85,15 L85,40', hint: 'Nét ngang gập' },
        { order: 8, path: 'M55,28 L85,28', hint: 'Nét ngang giữa' },
        { order: 9, path: 'M55,40 L85,40', hint: 'Nét ngang đóng' },
        { order: 10, path: 'M50,45 L50,85 Q50,95 40,95', hint: 'Nét sổ móc giữa' },
        { order: 11, path: 'M55,55 L85,55 L90,65', hint: 'Nét ngang gập' },
        { order: 12, path: 'M55,70 L85,70 L90,80', hint: 'Nét ngang gập' },
        { order: 13, path: 'M55,85 L85,85 L90,95', hint: 'Nét ngang gập' },
        { order: 14, path: 'M70,55 L70,85', hint: 'Nét sổ trong 1' },
        { order: 15, path: 'M80,55 L80,85', hint: 'Nét sổ trong 2' },
        { order: 16, path: 'M25,85 Q35,95 45,95', hint: 'Nét mác/phẩy dưới' }
      ]
    }
  },
  { 
    id: 213, radical: '龜', pinyin: 'guī', meaningVi: 'quy (rùa)', strokes: 16, examples: ['龜', '龜'],
    strokeOrder: {
      totalStrokes: 16,
      strokes: [
        { order: 1, path: 'M50,10 Q45,15 40,20', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M35,20 L35,45', hint: 'Nét sổ trái' },
        { order: 3, path: 'M35,20 L65,20 L65,45', hint: 'Nét ngang gập' },
        { order: 4, path: 'M35,33 L65,33', hint: 'Nét ngang giữa' },
        { order: 5, path: 'M35,45 L65,45', hint: 'Nét ngang đóng' },
        { order: 6, path: 'M50,20 L50,45', hint: 'Nét sổ giữa' },
        { order: 7, path: 'M30,55 L30,90 Q30,95 85,95', hint: 'Nét sổ gập ngang' },
        { order: 8, path: 'M30,55 L80,55 L85,90 Q85,95 75,95', hint: 'Nét ngang gập móc' },
        { order: 9, path: 'M40,55 L40,90', hint: 'Nét sổ trong 1' },
        { order: 10, path: 'M55,55 L55,90', hint: 'Nét sổ trong 2' },
        { order: 11, path: 'M70,55 L70,90', hint: 'Nét sổ trong 3' },
        { order: 12, path: 'M30,68 L80,68', hint: 'Nét ngang giữa 1' },
        { order: 13, path: 'M30,80 L80,80', hint: 'Nét ngang giữa 2' },
        { order: 14, path: 'M20,55 Q15,65 10,75', hint: 'Nét phẩy cực trái' },
        { order: 15, path: 'M90,55 Q95,65 100,75', hint: 'Nét chấm cực phải' },
        { order: 16, path: 'M50,5 L50,15', hint: 'Nét sổ cực ngắn trên cùng' }
      ]
    }
  },
  { 
    id: 214, radical: '龠', pinyin: 'yuè', meaningVi: 'dược (sáo)', strokes: 17, examples: ['龢', '龤', '龣'],
    strokeOrder: {
      totalStrokes: 17,
      strokes: [
        { order: 1, path: 'M50,10 Q35,25 20,40', hint: 'Nét phẩy trên' },
        { order: 2, path: 'M50,10 Q65,25 80,40', hint: 'Nét mác trên' },
        { order: 3, path: 'M35,35 L65,35', hint: 'Nét ngang trong 1' },
        { order: 4, path: 'M40,40 Q45,40 45,45', hint: 'Nét chấm trái' },
        { order: 5, path: 'M55,40 Q60,40 60,45', hint: 'Nét chấm phải' },
        { order: 6, path: 'M25,50 L75,50', hint: 'Nét ngang giữa' },
        { order: 7, path: 'M30,50 L30,95', hint: 'Nét sổ trái' },
        { order: 8, path: 'M30,50 L70,50 L70,95', hint: 'Nét ngang gập' },
        { order: 9, path: 'M30,65 L70,65', hint: 'Nét ngang giữa 2' },
        { order: 10, path: 'M30,80 L70,80', hint: 'Nét ngang giữa 3' },
        { order: 11, path: 'M30,95 L70,95', hint: 'Nét ngang đóng' },
        { order: 12, path: 'M40,50 L40,95', hint: 'Nét sổ trong 1' },
        { order: 13, path: 'M50,50 L50,95', hint: 'Nét sổ trong 2' },
        { order: 14, path: 'M60,50 L60,95', hint: 'Nét sổ trong 3' },
        { order: 15, path: 'M15,70 Q20,70 25,70', hint: 'Nét ngang ngắn trái' },
        { order: 16, path: 'M75,70 Q80,70 85,70', hint: 'Nét ngang ngắn phải' },
        { order: 17, path: 'M50,45 L50,50', hint: 'Nét sổ cực ngắn giữa' }
      ]
    }
  },
];
