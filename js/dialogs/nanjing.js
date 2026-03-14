/**
 * 南京保卫战 - 完整剧本数据（含分支选项）
 * 
 * 对话数据结构说明：
 * - speaker: 说话者名称
 * - text: 对话文本
 * - bgImage: 背景图片路径（预留接口）
 * - characterImage: 人物立绘路径（预留接口）
 * - bgm: 背景音乐路径（可选，切换音乐时使用）
 * - choices: 选项数组（可选）
 *   - text: 选项文本
 *   - isHistorical: 是否为历史正确选项
 *   - ifResponse: 如果选了非历史选项，显示的if线对话数组
 */

export const NANJING_DIALOGS = [
  // ===== 序章：角色代入 =====
  {
    speaker: '系统',
    text: '欢迎来到南京保卫战。在这段历史中，你将扮演——唐生智将军。',
    bgImage: 'images/nanjing/nan.png',
    characterImage: 'images/nanjing/char_tang.png',
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '系统',
    text: '唐生智，字孟潇，湖南东安人，国民革命军陆军一级上将。',
    bgImage: 'images/nanjing/tang.jpg',
    characterImage: 'images/nanjing/char_tang.png'
  },
  {
    speaker: '系统',
    text: '你曾是北伐名将，统领湘军转战四方，人称"小诸葛"。年轻时与蒋介石多有争斗，虽已握手言和，但彼此仍存芥蒂。',
    bgImage: 'images/nanjing/zhan.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '系统',
    text: '1930年中原大战后，你下野赋闲，远离战场已近七年。如今身体抱恙，本应安养，却在国难当头之际重返军界。',
    bgImage: 'images/nanjing/zhan.jpg',
    characterImage: 'images/nanjing/xiangchu.jpg'
  },
  {
    speaker: '系统',
    text: '现在是1937年11月，淞沪会战刚刚结束，日军兵锋直指首都南京。你将面临人生中最艰难的抉择...',
    bgImage: 'images/nanjing/scene_nanjing_city.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '你（唐生智）',
    text: '（内心独白）自淞沪败退以来，南京城内人心惶惶。作为军委会警卫执行部主任，我不能坐视不管...',
    bgImage: 'images/nanjing/scene_tang_think.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },

  // ===== 第一章：南京守与不守 =====
  {
    speaker: '旁白',
    text: '1937年的南京，没有一个中国人愿意提起这场悲壮的南京保卫战。',
    bgImage: 'images/nanjing/scene_intro.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '故事还得从淞沪战场说起。1937年11月9号，蒋委员长发布总撤退令，上海守军全线败退。',
    bgImage: 'images/nanjing/zhan.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '接下来一个最直接的问题就是——南京，守还是不守？',
    bgImage: 'images/nanjing/shou.png',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '11月13号，蒋委员长第一次开会。白崇禧、何应钦、徐永昌都建议南京弃守。',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/char_generals.png'
  },
  {
    speaker: '蒋介石',
    text: '南京关系国际观瞻，还是应该守一下的。大家分头再想想。',
    bgImage: 'images/nanjing/cheng.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '旁白',
    text: '11月16号，第二次会议。新增李宗仁、你（唐生智）、作战厅长刘斐参会。',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: null
  },
  {
    speaker: '刘斐',
    text: '如果一定要守，建议用12至18个团的兵力象征性守一下，然后就撤。',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/liufei.webp'
  },
  {
    speaker: '李宗仁',
    text: '从军事上看，南京已是死地。北面背水，东西南三面都是日军，而且日寇士气正盛，这怎么守？',
    bgImage: 'images/nanjing/map1.webp',
    characterImage: 'images/nanjing/li.webp'
  },
  {
    speaker: '旁白',
    text: '连德国顾问法肯豪森也赞同李宗仁的看法。意见似乎已成一边倒。',
    bgImage: 'images/nanjing/map1.webp',
    characterImage: null
  },
  {
    speaker: '你（唐生智）',
    text: '（内心独白）众人都主张弃守，但南京是首都，是总理陵寝所在，就这样不战而退吗？我该如何表态？',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/tang.jpg',
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3',
    // ===== 第一个分支选择：守还是不守 =====
    choices: [
      {
        text: '赞同弃守——"南京确实难守，不如保存实力"',
        isHistorical: false,
        ifResponse: [
          {
            speaker: '旁白',
            text: '【历史假设线】如果唐生智选择沉默或赞同弃守...',
            bgImage: 'images/nanjing/scene_if1.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '南京可能会不战而降，日军兵不血刃占领首都，这对全国抗战士气将是毁灭性打击。',
            bgImage: 'images/nanjing/city_po.webp',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '国际社会会认为中国毫无抵抗意志，国际调停的最后希望也将彻底破灭。',
            bgImage: 'images/nanjing/city_po.webp',
            characterImage: null
          },
          {
            speaker: '你（唐生智）',
            text: '（内心独白）不对...我不能这样选择。南京是国都，是民族尊严的象征，我必须站出来！',
            bgImage: 'images/nanjing/kaihui.jpg',
            characterImage: 'images/nanjing/tang.jpg'
          }
        ]
      },
      {
        text: '挺身而出——"南京应守！南京乃国都，岂能不战而弃！"',
        isHistorical: true
      }
    ]
  },
  {
    speaker: '你（唐生智）',
    text: '南京应守！南京乃我国都，又是孙总理陵墓之所在！',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '你（唐生智）',
    text: '如此放弃南京，何以对总理在天之灵！',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '这个道德高度，以上谁敢反驳？全场鸦雀无声。',
    bgImage: 'images/nanjing/scene_meeting2.jpg',
    characterImage: null
  },
  {
    speaker: '蒋介石',
    text: '唐主任说的很好，大家分头再想想。',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '旁白',
    text: '会后，蒋委员长找到你单独谈话。',
    bgImage: 'images/nanjing/scene_private_talk.jpg',
    characterImage: null
  },
  {
    speaker: '蒋介石',
    text: '你觉得谁来守比较合适？',
    bgImage: 'images/nanjing/talk.png',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '你（唐生智）',
    text: '（内心独白）委员长这是在试探我吗？我该如何回答？',
    bgImage: 'images/nanjing/talk.png',
    characterImage: 'images/nanjing/tang.jpg',
    // ===== 第二个分支选择：谁来守 =====
    choices: [
      {
        text: '推荐他人——"找个兵团司令或者军长都可以"',
        isHistorical: true
      },
      {
        text: '主动请缨——"我愿亲自镇守南京！"',
        isHistorical: false,
        ifResponse: [
          {
            speaker: '旁白',
            text: '【历史假设线】如果此时就主动请缨...',
            bgImage: 'images/nanjing/scene_if2.jpg',
            characterImage: null
          },
          {
            speaker: '蒋介石',
            text: '孟潇兄不要急，此事还需从长计议。',
            bgImage: 'images/nanjing/talk.png',
            characterImage: 'images/nanjing/jiangshi.png'
          },
          {
            speaker: '旁白',
            text: '历史上，蒋介石此时还在犹豫人选。过早表态反而显得急切，会让委员长怀疑你的动机。',
            bgImage: 'images/nanjing/scene_if2.jpg',
            characterImage: null
          },
          {
            speaker: '你（唐生智）',
            text: '（内心独白）我应该稳重些，先看看委员长的意思...',
            bgImage: 'images/nanjing/scene_private_talk.jpg',
            characterImage: 'images/nanjing/tang.jpg'
          }
        ]
      }
    ]
  },
  {
    speaker: '你（唐生智）',
    text: '找个兵团司令或者军长都可以啊。',
    bgImage: 'images/nanjing/talk.png',
    characterImage: 'images/nanjing/tang.jpg',
  },
  {
    speaker: '蒋介石',
    text: '这些个什么司令辈的资历太浅，威信不够。咱俩分头再想想。',
    bgImage: 'images/nanjing/talk.png',
    characterImage: 'images/nanjing/jiangshi.png',
  },
  {
    speaker: '旁白',
    text: '第二天，蒋委员长又找你谈心。',
    bgImage: 'images/nanjing/talk2.jpg',
    characterImage: null
  },
  {
    speaker: '蒋介石',
    text: '我想好了。当今天下能守南京的豪杰唯有两人——一个是我，一个是你。',
    bgImage: 'images/nanjing/talk2.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '蒋介石',
    text: '但是我呢，你也知道最近比较忙。你看如何是好呢？',
    bgImage: 'images/nanjing/talk2.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '你（唐生智）',
    text: '（内心独白）委员长话已至此，我已别无选择。守南京，这副重担，只能由我来扛了...',
    bgImage: 'images/nanjing/talk2.jpg',
    characterImage: 'images/nanjing/tang.jpg',
    // ===== 第三个分支选择：是否接受任命 =====
    choices: [
      {
        text: '婉拒——"我身体欠佳，恐难当此重任"',
        isHistorical: false,
        ifResponse: [
          {
            speaker: '旁白',
            text: '【历史假设线】如果唐生智婉拒...',
            bgImage: 'images/nanjing/scene_if3.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '蒋介石将陷入困境。高级将领中，没有人愿意接下这个必败之局。',
            bgImage: 'images/nanjing/scene_if3.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '南京保卫战可能以更加混乱的方式展开，或者直接不战而弃。无论哪种结果，都将是民族的耻辱。',
            bgImage: 'images/nanjing/city_po.webp',
            characterImage: null
          },
          {
            speaker: '你（唐生智）',
            text: '（内心独白）不...既然我在会上挺身表态，现在岂能退缩？这是我的责任！',
            bgImage: 'images/nanjing/talk2.jpg',
            characterImage: 'images/nanjing/tang.jpg'
          }
        ]
      },
      {
        text: '慨然应允——"那就我来吧！"',
        isHistorical: true
      }
    ]
  },
  {
    speaker: '你（唐生智）',
    text: '那就我来吧。',
    bgImage: 'images/nanjing/talk2.png',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '应该说，这个人选不太好。首先，两人年轻的时候斗过很多次，虽然现在已一笑泯恩仇，但缺乏根本的信任。',
    bgImage: 'images/nanjing/scene_analysis.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '第二，唐生智下野六七年了，早已远离一线战场，业务能力已经脱离这个时代。组织南京保卫战这种复杂项目，他水平不够。',
    bgImage: 'images/nanjing/scene_analysis.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '第三，唐身体很差，根本不适合。但高级别将领中就他表了态，所以只能选他。',
    bgImage: 'images/nanjing/scene_analysis.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '11月18号，第三次会议。老蒋开门见山——',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '蒋介石',
    text: '南京乃国际观瞻所系，又是总理陵寝所在，决不能不战而退，拱手让敌。谁愿当此重任？',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '唐生智',
    text: '末将愿往！',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '蒋介石',
    text: '孟潇兄愿意，那真是太合适不过了！',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '旁白',
    text: '11月20号，唐生智正式上任南京卫戍司令长官，开始部署城防。罗卓英、刘兴任副司令。',
    bgImage: 'images/nanjing/scene_command.jpg',
    characterImage: 'images/nanjing/char_tang.png'
  },

  // ===== 第二章：战略分析 =====
  {
    speaker: '旁白',
    text: '此时的南京到底该不该守呢？从军事角度上说，肯定是不应该的。',
    bgImage: 'images/nanjing/scene_map.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '南京外围有牛首山、乌龙山炮台、雨花台、紫金山，遍布钢筋混凝土的碉堡，城外还有城墙和护城河。',
    bgImage: 'images/nanjing/map2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '如果南京还叫不能守，这世界上大概没有能守的城市了。',
    bgImage: 'images/nanjing/scene_fortification.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '可是事实上，我们放着这些耗巨资修建的坚固工事不用，却拿几十万大军顶着飞机和舰炮，去上海郊区的泥坑里和敌人死磕填人头，把主力全耗光。',
    bgImage: 'images/nanjing/diaobao.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '回到南京的时候已经是残兵败将，这些工事都没有足够的人去填充了。从军事策略上，上海和南京的重点完完全全搞反了，两头扑空。',
    bgImage: 'images/nanjing/scene_retreat.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '老蒋自己也很清楚。他在日记中写道：',
    bgImage: 'images/nanjing/scene_diary.jpg',
    characterImage: null
  },
  {
    speaker: '蒋介石（日记）',
    text: '南京孤城不能守，然不能不守。对上对下，对国对民，殊难为怀也。',
    bgImage: 'images/nanjing/scene_diary.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '旁白',
    text: '一方面，老蒋到这时候还在期盼国际调停，把南京城当成一个巨型的四行仓库，400壮士变成了4万壮士。',
    bgImage: 'images/nanjing/scene_hope.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '这个思路看上去强硬，其实软弱。从来就没有什么救世主，唯一的出路，就是做自己的主。',
    bgImage: 'images/nanjing/scene_reality.jpg',
    characterImage: null
  },

  // ===== 第三章：日军进攻 =====
  {
    speaker: '旁白',
    text: '日军方面，参谋本部给了一条制令线——苏州到嘉兴以东不要再继续往前。但这帮日军已经杀红了眼。',
    bgImage: 'images/nanjing/ri1.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '11月17号，杭州湾登陆的第十军柳川平助表示要独自果敢地向南京追击，开始自作主张继续进军。',
    bgImage: 'images/nanjing/ri2.jpg',
    characterImage: 'images/nanjing/guizi1.jpg'
  },
  {
    speaker: '旁白',
    text: '北边的上海派遣军也不甘示弱。11月19号占领苏州，25号占领无锡，并开始围攻江阴要塞。',
    bgImage: 'images/nanjing/ri3.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '11月27号，第十军向苏浙皖三省交界的广德发起猛攻。镇守此处的是饶国华中将率领的川军145师。',
    bgImage: 'images/nanjing/chuanjun.jpg',
    characterImage: 'images/nanjing/hua.webp',
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '他们的装备很差——斗笠、草鞋、大刀步枪。但他们的斗志很强。',
    bgImage: 'images/nanjing/chuanjun.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '血战三天后，到30号全师只剩一个营。敌人步步紧逼。',
    bgImage: 'images/nanjing/scene_guangde_battle.jpg',
    characterImage: null
  },
  {
    speaker: '饶国华',
    text: '我们出川的时候说过，收复失地，血战到底。今天是兑现诺言的时候了。',
    bgImage: 'images/nanjing/chuanjun.jpg',
    characterImage: 'images/nanjing/hua.webp'
  },
  {
    speaker: '旁白',
    text: '他带着大家炸毁了广德机场，然后为了不做俘虏，自杀殉国。后来饶国华被国民政府追晋为二级上将。',
    bgImage: 'images/nanjing/fly.png',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '12月1号，江阴要塞弃守。在过去的5天时间里，要塞官兵顽强作战，共击沉击伤日舰7艘，有效地迟滞了敌军。',
    bgImage: 'images/nanjing/city_po.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '同一天，华中派遣军松井石根发布中方作战命令第二十五号，兵分三路向南京进军。',
    bgImage: 'images/nanjing/ri3.jpg',
    characterImage: 'images/nanjing/guizi2.jpg',
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },

  // ===== 第四章：南京防守部署 =====
  {
    speaker: '旁白',
    text: '现在介绍一下南京的防守安排——',
    bgImage: 'images/nanjing/map1.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '孙元良88师防守雨花台以及身后的水西门、中华门。宋希濂36师防守挹江门、玄武门和幕府山。',
    bgImage: 'images/nanjing/map4.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '教导总队负责光华门、中山门、太平门以及紫金山。宪兵总队守清凉山和汉中门。',
    bgImage: 'images/nanjing/map4.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '江宁要塞部队负责乌龙山要塞和长江江防。防空部队主力在五台山，其余布置在下关、大校场、自来水塔、电灯厂。',
    bgImage: 'images/nanjing/map4.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '从10月30号起，老蒋又陆续给南京补充了很多部队——66军、74军、83军。他们被安排在江宁镇、淳化镇、牛首山和句容镇构筑外围防线。',
    bgImage: 'images/nanjing/map4.jpg',
    characterImage: null
  },

  // ===== 第五章：句容汤山保卫战 =====
  {
    speaker: '旁白',
    text: '正东方向，12月5号，中岛今朝吾的16师团抵达句容。防守此处的是已经在淞沪战场被打残的粤军66军。',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '军长叶肇苦战到次日，句容失守。汤山保卫战开打——这里离中山门只有30公里。',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: 'images/nanjing/yezhao.jpeg'
  },
  {
    speaker: '旁白',
    text: '国军占据了好几处高地，但日军的重武器太多了，完全抹平了我们制高点的优势。',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '在汤山公路旁有一座小山，山上有国军300个人死战不退。日军放火烧山把他们逼到山顶，然后使用迫击炮猛轰。',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '这300个战士全部殉国。',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '在火力不成正比的情况下，所谓防守就是用命换时间。但一直到12月8号，66军的部队还顶着汤山河两侧的高地。',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: null
  },

  // ===== 第六章：淳化镇血战 =====
  {
    speaker: '旁白',
    text: '东南方向，12月5号，日军第三师团开始猛攻淳化镇和湖熟镇。淳化离中华门只剩18公里。',
    bgImage: 'images/nanjing/chunhua.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '坐镇此处的是74军刚从淞沪战场撤下来的王耀武51师。',
    bgImage: 'images/nanjing/chunhua.webp',
    characterImage: 'images/nanjing/wangyaowu.webp'
  },
  {
    speaker: '旁白',
    text: '双方血战三日。301团团长纪鸿儒在肉搏中被连捅7刀负重伤，全团几乎全军覆没。',
    bgImage: 'images/nanjing/chunhua.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '到8号下午淳化镇失守，王耀武奉命撤回城内。但需要有人断后，这个任务落在刚刚赶到的305团身上。',
    bgImage: 'images/nanjing/chunhua.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '团长名叫张灵甫。他带领全团士兵向紫金山的方向遥遥拜祭，宣誓与首都共存亡。',
    bgImage: 'images/nanjing/chunhua.webp',
    characterImage: 'images/nanjing/zhanglingfu.webp'
  },
  {
    speaker: '旁白',
    text: '日军步兵在大量坦克的掩护下，很快冲破了防线。张灵甫抄起冲锋枪，亲率敢死队发起反冲锋！',
    bgImage: 'images/nanjing/tank.jpg',
    characterImage: 'images/nanjing/zhanglingfu.webp'
  },
  {
    speaker: '旁白',
    text: '以更疯狂的气势压倒疯狂的日寇，又夺回阵地。张灵甫左臂中弹，但拒绝撤离，直到完成阻击任务，带领全团成功转移到了雨花台阵地。',
    bgImage: 'images/nanjing/chunhua.webp',
    characterImage: 'images/nanjing/zhanglingfu.webp'
  },

  // ===== 第七章：牛首山保卫战 =====
  {
    speaker: '旁白',
    text: '西南方向，12月5号，日军向牛首山进军。此处是溧水、马鞍山进入南京的重要通道，自古兵家必争之地。岳飞曾在这里大败金兵。',
    bgImage: 'images/nanjing/yuefei.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '防守这个点的是74军的另一支队伍——冯圣法58师。他们也是从罗店撤下来的，残破不堪，却一样斗志昂扬。',
    bgImage: 'images/nanjing/niu.jpg',
    characterImage: 'images/nanjing/fengshengfa.webp'
  },
  {
    speaker: '旁白',
    text: '日军怀疑牛首山上有重兵防守，出动大批飞机先是密集轰炸，再加半个小时的炮击，把整座山都烧成了红色。',
    bgImage: 'images/nanjing/niu.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '然后1000多个步兵小心翼翼地上山了。一直爬到半山腰都没有活人的迹象，鬼子们松了口气。',
    bgImage: 'images/nanjing/niu.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '但就在此刻——机枪声响起！咱们一直在这里等着你们呢！',
    bgImage: 'images/nanjing/niu.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '敌人死伤惨重滚下山去。当夜又派出三个侦察连带了一批汽油前去"问候"，给日军来了个火烧连营，歼敌800多人！',
    bgImage: 'images/nanjing/niu.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '58师在牛首山阵地一直坚持到9号晚上，面临全面合围才奉命撤退。',
    bgImage: 'images/nanjing/niu.jpg',
    characterImage: null
  },

  // ===== 第八章：紫金山与教导总队 =====
  {
    speaker: '旁白',
    text: '日军8号占领汤山之后开始进攻紫金山。紫金山最高处叫第一峰，次高处叫第二峰，也叫头陀岭。',
    bgImage: 'images/nanjing/map2.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '拿下这两座峰就可以用炮火覆盖南京全城。古语云：紫金山上，南京先亡。',
    bgImage: 'images/nanjing/zijinshan2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '山的东麓凸起一个小高地，俗称老虎洞。要占领第一峰和第二峰，必须先拿下老虎洞。',
    bgImage: 'images/nanjing/zijinshan2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '到这里就进入国军王牌部队的防守范围了——中央军校教导总队。',
    bgImage: 'images/nanjing/zijinshan2.jpg',
    characterImage: 'images/nanjing/zhongyang1.jpg'
  },
  {
    speaker: '旁白',
    text: '教导总队组建于1933年，全德式装备，由德国步兵专科学校毕业的桂永清任总队长。编制大、装备好，本身是培养干部的，属于不折不扣的御林军。',
    bgImage: 'images/nanjing/zhongyang2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '813淞沪会战时，教导总队有43000人，超过一个军的配置。血战4天伤亡1万多人，但也出色地完成了坚守的任务。',
    bgImage: 'images/nanjing/zhongyang1.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '淞沪会战后，老蒋本想让他们撤去武汉重新发育，桂永清强烈要求留在南京。老蒋预支了12月的军饷——但大多数人也没花上这工资。',
    bgImage: 'images/nanjing/zhongyang1.jpg',
    characterImage: 'images/nanjing/guiyongqing.webp'
  },
  {
    speaker: '旁白',
    text: '此时的紫金山上早已修筑好大量钢筋混凝土碉堡。镇守第一关老虎洞的是罗宇峰的五团三营。',
    bgImage: 'images/nanjing/diaobao.jpg',
    characterImage: 'images/nanjing/luoyufeng.webp'
  },
  {
    speaker: '旁白',
    text: '8号拂晓，罗宇峰观察到有一大堆日军在马群集结，果断呼叫山上的榴弹炮抢先开火，把这坨鬼子炸成了人渣！',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '日军搞不清楚国军是从哪里开的炮，于是升起了巨大的观测气球——就是欺负我们没有空军。大概有500米高，比紫金山最高峰还高。',
    bgImage: 'images/nanjing/zijinshan2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '8号午后日军根据气球的指引猛轰老虎洞阵地。紫金山上的工事和意志都远超想象的硬，日军步兵冲锋死伤惨重。',
    bgImage: 'images/nanjing/diaobao.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '9号拂晓，日军增加一倍的兵力，加上大量烟雾弹的掩护再攻——再失败。',
    bgImage: 'images/nanjing/diaobao.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '下午，日军利用风向优势开始投放燃烧弹和毒气弹。阵地一片火海，全营伤亡过半，但人死战不退！',
    bgImage: 'images/nanjing/diaobao.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '营长罗宇峰英勇殉国。桂永清见阵地已被日军火力完全覆盖，无法增援，决定弃守老虎洞，撤到第二道防线西山阵地。',
    bgImage: 'images/nanjing/map4.jpg',
    characterImage: null
  },

  // ===== 第九章：蒋介石离宁 =====
  {
    speaker: '旁白',
    text: '视线回到南京城内。12月6号晚上，老蒋组织了一次最后的晚餐。',
    bgImage: 'images/nanjing/scene_last_dinner.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '蒋介石',
    text: '大家要有破釜沉舟的勇气。定安军的援军已经到武汉了，即将赶来南京。大家坚持住，定有办法！',
    bgImage: 'images/nanjing/scene_last_dinner.jpg',
    characterImage: 'images/nanjing/jiangshi.png'
  },
  {
    speaker: '旁白',
    text: '12月7号凌晨5点，蒋介石从明故宫机场飞离南京。此时离1927年国民政府定都南京，正好10年。',
    bgImage: 'images/nanjing/feiji.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '8号晚上，唐生智下令所有部队退守复廓阵地，也就是第二道防线，准备依托城墙坚守。',
    bgImage: 'images/nanjing/map4.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '松井石根通过间谍得知此事，觉得蒋介石都离开了，他们肯定是准备放弃了。',
    bgImage: 'images/nanjing/scene_matsui_thinking.jpg',
    characterImage: 'images/nanjing/guizi2.webp'
  },
  {
    speaker: '旁白',
    text: '于是在8号这天，松井石根写了一份劝降书，9号把大批传单空投进南京，要求中国代表10号中午举白旗出中山门投降，否则立刻攻城。',
    bgImage: 'images/nanjing/scene_leaflet.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '10号上午，日军代表来到中山门正门口，就是现在中山门大街和梦泉大街交汇的位置。从11:41直等到12:05——一个人影都没有。',
    bgImage: 'images/nanjing/scene_zhongshanmen_wait.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '鬼子终于明白了——他们的鬼心思根本就是做梦。南京不会不战而降！',
    bgImage: 'images/nanjing/xuezhan.png',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '日军下达总攻击命令——南京保卫战的最后时刻到了！',
    bgImage: 'images/nanjing/xuezhan.png',
    characterImage: null
  },

  // ===== 第十章：雨花台血战 =====
  {
    speaker: '旁白',
    text: '黑云压城城欲摧，甲光向日金鳞开。正南方向城墙外的最后一个据点叫雨花台。',
    bgImage: 'images/nanjing/yuhuatai.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '雨花台高100米，长3500米，为南京城南的制高点、重要堡垒。山顶有三座大炮台，对周边敌军能形成持续杀伤。',
    bgImage: 'images/nanjing/yuhuatai.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '镇守此处的是88师的朱赤262旅和高致松264旅。264旅的上一任旅长就是淞沪会战中牺牲的第一个将军——黄梅兴。',
    bgImage: 'images/nanjing/yuhuatai2.jpg',
    characterImage: 'images/nanjing/zhuchi.webp'
  },
  {
    speaker: '旁白',
    text: '他们的对手是谷寿夫第六师团。从上海过来这一路，谷寿夫这个禽兽已经屠杀了无数平民。到了让他咬钉子的时候了。',
    bgImage: 'images/nanjing/yuhuatai2.jpg',
    characterImage: 'images/nanjing/gushoufu.webp'
  },
  {
    speaker: '旁白',
    text: '雨花台阵地修筑有大量铁丝网、暗堡、火力点和混凝土碉堡，对于步兵具有碾压的优势。但日军有飞机，又能从更高维度压制雨花台。',
    bgImage: 'images/nanjing/yuhuatai2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '就这样，鬼子玩命强攻，国军据险死守，双方进入僵持。日军付出了很大的代价，但还是夺下了阵地右翼的好几处阵地。',
    bgImage: 'images/nanjing/yuhuatai2.jpg',
    characterImage: null
  },

  // ===== 第十一章：中华门保卫战 =====
  {
    speaker: '旁白',
    text: '与此同时，就在雨花台身后，中华门的攻城战也打响了。',
    bgImage: 'images/nanjing/zhonghuamen.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '中华门是南京最大的一座城楼，东西宽90米，南北长128米，前后四重城门，23个藏兵洞，城门之宏伟堪称世界之最。',
    bgImage: 'images/nanjing/zhonghuamen.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '这里的日军来自第六师团和114师团，而防守城门的是88师和51师306团。他们奋勇作战，日军久攻不下。',
    bgImage: 'images/nanjing/zhonghuamen_fight.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '但此时雨花台部分阵地已经失守，日军将大炮推上雨花台，开始肆无忌惮地直接轰击中华门！',
    bgImage: 'images/nanjing/paoji.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '炮弹一枚又一枚砸在城墙上，就如同一下又一下砸在国人的心上。这种感觉很痛苦，但我们不该忘记。',
    bgImage: 'images/nanjing/chunhua.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '谷寿夫以为中国军队撑不住了，在秦淮河上搭起浮桥，派两辆坦克和一队步兵开始渡河强攻。',
    bgImage: 'images/nanjing/tank.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '51师306团团长邱维达当机立断——数门步兵炮直瞄射击！',
    bgImage: 'images/nanjing/tangshan.jpg',
    characterImage: 'images/nanjing/huangweida.webp'
  },
  {
    speaker: '旁白',
    text: '两辆坦克瞬间中弹滚入秦淮河，后面的步兵一下六神无主。邱维达命令一个连立刻反冲锋，日军溃退！',
    bgImage: 'images/nanjing/rijunkuibai.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '这一天，谷寿夫在中华门毫无斩获。',
    bgImage: 'images/nanjing/chuanjun.jpg',
    characterImage: null
  },

  // ===== 第十二章：光华门血战 =====
  {
    speaker: '旁白',
    text: '东南方向，光华门的战斗也进入白热化。从拂晓开始日军反复炮击光华门城门。',
    bgImage: 'images/nanjing/guanghuamen.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '到下午4点，城门外门被轰出一个大洞。一股日军敢死队在密集火力掩护下突入光华门，深入城门内200米纵深，占据了两侧的房屋作为据点。',
    bgImage: 'images/nanjing/guanghuamen.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '形势非常危急！27师发起绝命反击！',
    bgImage: 'images/nanjing/fight_guang.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '259旅旅长易安华和261旅旅长陈颐鼎各带一个团兵力，从两个方向向城内日寇发起反冲锋！',
    bgImage: 'images/nanjing/yianhua.webp',
    characterImage: 'images/nanjing/chen.webp'
  },
  {
    speaker: '旁白',
    text: '易安华将军头部、手臂多处中弹后仍坚持作战，他于两天后壮烈殉国。',
    bgImage: 'images/nanjing/fly.png',
    characterImage: 'images/nanjing/yianhua.webp'
  },
  {
    speaker: '旁白',
    text: '战至天黑，城内的日军被全部消灭！',
    bgImage: 'images/nanjing/scene_guanghuamen_clear.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '可是光华门城门洞里还苟着一堆，此处是射击死角无法清理。',
    bgImage: 'images/nanjing/scene_guanghuamen_tunnel.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '这时学霸云集的教导总队秀了一把！法国枫丹白露炮兵学校毕业的高材生——教导总队一旅二团团长谢承瑞想到了办法。',
    bgImage: 'images/nanjing/scene_xiechengrui.jpg',
    characterImage: 'images/nanjing/xiechengrui.webp'
  },
  {
    speaker: '旁白',
    text: '半夜时分，他让大家把一批开了盖的汽油桶突然垂直丢下，几乎快落地的瞬间投掷火把——不给敌人逃窜和清理的时间！',
    bgImage: 'images/nanjing/fire.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '顿时烈火冲天，很多日军被烧成烤猪！',
    bgImage: 'images/nanjing/fire.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '紧接着156师也派出敢死队，用绳索坠城而下，将门洞内烧得半死的日军全部杀光。',
    bgImage: 'images/nanjing/fire.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '但之后他们临时改变了计划，没有沿着绳索爬上去，而是又冲向了旁边的通济营房，把营房内的日军也顺势歼灭——但敢死队自己也没有一个人回来。',
    bgImage: 'images/nanjing/dansidui.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '就这样，12月10号的光华门守住了。青山处处埋忠骨，何须马革裹尸还。',
    bgImage: 'images/nanjing/qingshan.png',
    characterImage: null
  },

  // ===== 第十三章：紫金山决战 =====
  {
    speaker: '旁白',
    text: '攻下老虎洞之后，日军开始进攻紫金山第二峰和西山。',
    bgImage: 'images/nanjing/map6.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '西山在哪里？孝陵卫——就现在南理工二号门街对面那座山。那是教导总队的营房-孝陵卫。',
    bgImage: 'images/nanjing/jiaodaozongdui.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '所以在此处血战到底，既是保家也是卫国，一炮双响。',
    bgImage: 'images/nanjing/baojiaweiguo.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '为了扫清射界，教导总队刚刚把自己孝陵卫的营房烧掉了——反正我们也不住了，到战死之前，住山上的碉堡里不就可以了吗？',
    bgImage: 'images/nanjing/fire2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '12月11号，日军16师团外加13师团部分开始强攻紫金山。在观测气球的指引下再次炮击和轰炸。',
    bgImage: 'images/nanjing/zijinshan2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '当每一根树枝都燃烧起来后，步兵攻山。教导总队火力很强，有多门战车防御炮。',
    bgImage: 'images/nanjing/jiaodaozongdui.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '日军之前没见过这种配置，冒进的坦克被反复击毁。但国军暴露后也是九死一生——一团战防炮连全体官兵全部牺牲。',
    bgImage: 'images/nanjing/scene_anti_tank.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '山上的地形更复杂，到处都是我们的碉堡，火力还能形成交叉掩护。日军前进的每一步，都要付出血的代价。',
    bgImage: 'images/nanjing/xuezhan.png',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '来吧鬼子们，为了今天我们已经准备了4年了！英雄有用武之地，哪怕只有一天，死生也不白活啊！',
    bgImage: 'images/nanjing/hero2.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '在敌人密集的火力覆盖下，碉堡一座接一座地哑火了。很多时候工事还完好，但里面的战士已经被炸死了。',
    bgImage: 'images/nanjing/lazhu.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '看这些碉堡的遗址，每一个枪眼都对着东南的方向，正如一双双圆睁的怒目，在瞪着侵略者，永远守护着身后的紫禁城。',
    bgImage: 'images/nanjing/diaobao.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '教导总队不断派出预备队反抢丢掉的阵地。到当天天黑，日军只夺下西山的一个。不屈的紫金山，还在继续昂首挺立！',
    bgImage: 'images/nanjing/buqu.png',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },

  // ===== 第十四章：12月11日激战 =====
  {
    speaker: '旁白',
    text: '由于前一天在光华门反复吃瘪，11日军把全部重武器都放到了雨花台和中华门一线。',
    bgImage: 'images/nanjing/yuhuatai2.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '在日军炮火的疯狂咆哮下，雨花台顶的国军还在用倔强的一声声炮响，给隔壁中华门城楼上的战友们打着气。',
    bgImage: 'images/nanjing/zhongyang1.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '但危机还是出现了。借助密集的火力掩护，几百个日军再次冲入中华门内！',
    bgImage: 'images/nanjing/scene_zhonghuamen_breach.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '为了不让他们占领据点，两个营的国军立刻冲上去拼刺刀！双方都退无可退，场面极其血腥！',
    bgImage: 'images/nanjing/cidao.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '双方踩着尸体拼杀，很快自己也成为尸体，躺在血海中的伤员还在继续搏斗，撕扯着对方的伤口。',
    bgImage: 'images/nanjing/cidao.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '但哪怕疼到撕心裂肺也没有人喊叫，因为最后的一丝力气都要用来杀死敌人。只要一息尚存，我们就绝不屈服！',
    bgImage: 'images/nanjing/yongbuyanqi.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '最终，攻入城的这一股日军又被消灭了。',
    bgImage: 'images/nanjing/scene_zhonghuamen_win.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '与此同时，其他各处防线全面告急——水西门摇摇欲坠，赛虹桥血雨腥风，乌龙山岌岌可危。',
    bgImage: 'images/nanjing/heiyun.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '就在此刻，更可怕的事出现了。10号晚上芜湖陷落，11号上午日军国崎支队从当涂过江，向浦口快速前进！',
    bgImage: 'images/nanjing/scene_flanked.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '外围防线只坚持了三天，现在后路又要被抄。老蒋突然急了。',
    bgImage: 'images/nanjing/scene_encircled.jpg',
    characterImage: null
  },

  // ===== 第十五章：撤退命令 =====
  {
    speaker: '旁白',
    text: '11号下午，委员长通过顾祝同打来电话，让你撤退。',
    bgImage: 'images/nanjing/scene_retreat_order.jpg',
    characterImage: "images/nanjing/guzhutong.webp",
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '你（唐生智）',
    text: '（内心独白）撤退？现在？各部队还在城墙上与敌人血战，突然撤退怎么可能？而且这事有鬼，顾祝同的话能信吗？',
    bgImage: 'images/nanjing/scene_retreat_order.jpg',
    characterImage: 'images/nanjing/tang.jpg',
    // ===== 第四个分支选择：是否立即撤退 =====
    choices: [
      {
        text: '立即撤退——"既然委员长下令，立即执行！"',
        isHistorical: false,
        ifResponse: [
          {
            speaker: '旁白',
            text: '【历史假设线】如果不加确认就立即撤退...',
            bgImage: 'images/nanjing/scene_if4.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '如果顾祝同传达的是误信或意图不明的指令，擅自撤退将是大罪。',
            bgImage: 'images/nanjing/scene_if4.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '此时各部队正在激战，突然撤退命令将导致全线混乱，伤亡会更加惨重。',
            bgImage: 'images/nanjing/scene_if4.jpg',
            characterImage: null
          },
          {
            speaker: '你（唐生智）',
            text: '（内心独白）不行，我必须要求委员长亲自下令，这样重大的事情必须有书面凭据！',
            bgImage: 'images/nanjing/scene_retreat_order.jpg',
            characterImage: 'images/nanjing/tang.jpg'
          }
        ]
      },
      {
        text: '要求确认——"这事太重大，我要看到委员长亲自发的指令！"',
        isHistorical: true
      }
    ]
  },
  {
    speaker: '你（唐生智）',
    text: '第一，马上撤做不到。现在各部队都在城墙上和敌人激烈交火，突然间怎么撤得下来？',
    bgImage: 'images/nanjing/scene_tang_reply.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '你（唐生智）',
    text: '第二，这事太重大，而且很突然。你说了不算，我要看到委员长亲手发的指令才算！',
    bgImage: 'images/nanjing/scene_tang_reply.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '11号晚上，老蒋的电报到了，明确指示：如情势不能久持时，可相机撤退。',
    bgImage: 'images/nanjing/chetui.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '唐生智一看就懂了——现在任务变了，把部队带出来最重要。至于南京城，老蒋不要了。',
    bgImage: 'images/nanjing/scene_tang_understand.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '他当夜让参谋部起草撤退命令，至于什么时候发，看明天的形势。',
    bgImage: 'images/nanjing/scene_retreat_plan.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '人生自古谁无死，留取丹心照汗青。',
    bgImage: 'images/nanjing/rensheng.jpg',
    characterImage: null
  },

  // ===== 第十六章：12月12日决战 =====
  {
    speaker: '旁白',
    text: '12月12号拂晓，88师的雨花台阵地走到了命运的尽头。',
    bgImage: 'images/nanjing/yuhuatai.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '日军集结100多架飞机猛炸，接着发起集团冲锋。朱赤带着大家顽强战斗到了生命的最后时刻。',
    bgImage: 'images/nanjing/feiji.webp',
    characterImage: 'images/nanjing/zhuchi.webp'
  },
  {
    speaker: '旁白',
    text: '262旅全旅官兵壮烈殉国！',
    bgImage: 'images/nanjing/lazhu.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '旁边264旅的高致松见朱赤的阵地已经沦陷，与其坐等敌人合围，不如索性拼了！带领剩下的战士发起反冲锋！',
    bgImage: 'images/nanjing/chuanjun.jpg',
    characterImage: 'images/nanjing/gaozhisong.webp'
  },
  {
    speaker: '旁白',
    text: '最终264旅全旅官兵壮烈殉国。战后高致松被国民政府追晋为陆军中将。至此，雨花台阵地全部陷落。',
    bgImage: 'images/nanjing/lazhu.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '与此同时，日军向中华门和水西门之间的赛虹桥也发起总攻。日军借助坦克的冲击多次突破，但每次都被国军拼死肉搏又反抢回来了。',
    bgImage: 'images/nanjing/tank.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '51师302团团长程智右手三根手指被子弹打断，血流不止。副官劝他退下，但他包扎完毕，又回到阵地。',
    bgImage: 'images/nanjing/fight_guang.jpg',
    characterImage: 'images/nanjing/chengzhi.webp'
  },
  {
    speaker: '程智',
    text: '南京是我国首都，城内有我们父母兄弟。我们与阵地共存亡，死在这里，死得其所！',
    bgImage: 'images/nanjing/death.png',
    characterImage: 'images/nanjing/chengzhi.webp'
  },
  {
    speaker: '旁白',
    text: '话音才落，他的腹部连中九弹，断肠涌出，壮烈牺牲。程智被国民政府追晋为陆军少将。',
    bgImage: 'images/nanjing/lazhu.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '紫金山区域12号的战斗趋于白热化。教导总队弃守西山，退到卫岗、中山门、明孝陵和梅花山。紫金山第二峰则继续坚守。',
    bgImage: 'images/nanjing/jiaodaozongdui.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '事实上，一直到南京城破的时刻，日军都没能拿下紫金山！教导总队这支王牌部队，出道即巅峰，实至名归。',
    bgImage: 'images/nanjing/jiaodaozongdui.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '他们的传奇和荣耀，也和战士们的英魂一起，永远地留在了1937年的南京。',
    bgImage: 'images/nanjing/nan.png',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '从凌晨开始，谷寿夫对中华门的总攻也开始了。到上午9点，中华门和水西门之间的城墙被炸出第一个缺口。',
    bgImage: 'images/nanjing/niu.jpg"',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '邱维达命令敢死队扑上去。营长胡豪、副团长刘历滋相继牺牲，但随后缺口越来越多。',
    bgImage: 'images/nanjing/scene_breach_defense.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '每一批日军爬上城楼，国军中就有一批新的敢死队填上去。来一批，填一批。',
    bgImage: 'images/nanjing/qingshan.png"',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '那些战士们也不知道什么持久战，不知道什么空间换时间。他们只知道——他们身后就是南京。',
    bgImage: 'images/nanjing/nanjing1.jpg"',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '国都破了我就亡了，宁可战死也不能做亡国奴！',
    bgImage: 'images/nanjing/wangguo.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '现在想想，当年的南京正是中国最艰难的时刻——组织混乱，装备落后，背水一战，四面楚歌。',
    bgImage: 'images/nanjing/map1.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '但就算到了这种时刻，那些战士们也没有放弃。他们是真正的英雄。',
    bgImage: 'images/nanjing/qingshan.png',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '我们这个民族从曾经趴着到今天站起来，受过多少辱，走过多少弯路，流过多少泪，死过多少人。中国能有今天是多么不容易！',
    bgImage: 'images/nanjing/scene_reflection2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '我们这些后人要努力啊，每一分每一秒可都要努力啊！',
    bgImage: 'images/nanjing/fendou.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '我们应该时刻想到，在1937年的中华门城墙上，曾有那么多英雄为了国家奋战至死。',
    bgImage: 'images/nanjing/81.webp',
    characterImage: null
  },

  // ===== 第十七章：撤退与混乱 =====
  {
    speaker: '旁白',
    text: '下午3点，你召开紧急会议。',
    bgImage: 'images/nanjing/kaihui.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '你（唐生智）',
    text: '各位还想守到什么时候？',
    bgImage: 'images/nanjing/scene_emergency_meeting.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '众将领简直感觉被冒犯——什么叫守到什么时候？是守到死的时候吗？',
    bgImage: 'images/nanjing/scene_generals_shock.jpg',
    characterImage: null
  },
  {
    speaker: '你（唐生智）',
    text: '委员长有最新指示——可相机撤退。',
    bgImage: 'images/nanjing/scene_emergency_meeting.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '桂永清',
    text: '现在只是中华门破了，紫金山还在我们手上！我们可以使用预备队去堵上！',
    bgImage: 'images/nanjing/scene_guiyongqing_object.jpg',
    characterImage: 'images/nanjing/guiyongqing.webp'
  },
  {
    speaker: '你（唐生智）',
    text: '（内心独白）桂永清说得有道理，但委员长已经下令撤退了...我该如何安排撤退？',
    bgImage: 'images/nanjing/scene_emergency_meeting.jpg',
    characterImage: 'images/nanjing/tang.jpg',
    // ===== 第五个分支选择：撤退方式 =====
    choices: [
      {
        text: '全部从下关过江——"所有部队一律从下关过江撤退！"',
        isHistorical: false,
        ifResponse: [
          {
            speaker: '旁白',
            text: '【历史假设线】如果所有部队都从下关过江...',
            bgImage: 'images/nanjing/scene_if5.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '下关码头只有那么大，船只也严重不足。数万人拥向一个码头，必然会造成更大的混乱和踩踏。',
            bgImage: 'images/nanjing/scene_if5.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '正面突围虽然困难，但至少能分散敌军注意力，也能让部分部队成功突围。',
            bgImage: 'images/nanjing/scene_if5.jpg',
            characterImage: null
          },
          {
            speaker: '你（唐生智）',
            text: '（内心独白）我应该制定一个分散的撤退方案，不能让所有人挤在一起...',
            bgImage: 'images/nanjing/scene_emergency_meeting.jpg',
            characterImage: 'images/nanjing/tang.jpg'
          }
        ]
      },
      {
        text: '死守到底——"继续守！与南京共存亡！"',
        isHistorical: false,
        ifResponse: [
          {
            speaker: '旁白',
            text: '【历史假设线】如果违背委员长命令继续死守...',
            bgImage: 'images/nanjing/scene_if5b.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '这将是拗命，会被军法严惩。而且以当前兵力，即使死守也只是徒增伤亡，无法改变结局。',
            bgImage: 'images/nanjing/scene_if5b.jpg',
            characterImage: null
          },
          {
            speaker: '旁白',
            text: '这些宝贵的抗战力量如果全部损失在南京，对之后的抗战将是更大的损失。',
            bgImage: 'images/nanjing/scene_if5b.jpg',
            characterImage: null
          },
          {
            speaker: '你（唐生智）',
            text: '（内心独白）不行，我必须执行命令，把部队带出去才是最重要的...',
            bgImage: 'images/nanjing/scene_emergency_meeting.jpg',
            characterImage: 'images/nanjing/tang.jpg'
          }
        ]
      },
      {
        text: '分散撤退——"部分正面突围，部分从下关过江"',
        isHistorical: true
      }
    ]
  },
  {
    speaker: '旁白',
    text: '你让参谋长周岚公布撤退方案：除了36师和宪兵总队从下关过江之外，其余部队向各自当面之敌突围。',
    bgImage: 'images/nanjing/scene_retreat_plan2.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '各将领当场提出异议：唐总司令，迎着当面之敌突围——这个不现实啊！如果我们有这个能力，那又怎么会守不住呢？',
    bgImage: "images/nanjing/shou.png",
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '特别是城南，比如87师和88师被规划的路线是到铁心桥再到古里村。可是这条路线要经过雨花台——但雨花台此时已经是日军的超级要塞了！',
    bgImage: 'images/nanjing/scene_impossible_route.jpg',
    characterImage: null
  },
  {
    speaker: '唐生智',
    text: '如果正面突围有难度，那88师、87师、74军和教导总队也可以从下关过江。',
    bgImage: 'images/nanjing/scene_tang_compromise.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '这个就大大削弱了整条命令的严肃性——反正是撤退，既然允许过江，那当然去过江，谁还愿意顶着日军的机枪去突围呢？',
    bgImage: 'images/nanjing/scene_chaos_begin.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '于是悲剧开始了。12号傍晚开始，从新街口、中山路到鼓楼、中山北路、挹江门这条路线，挤满了争先恐后的溃兵。',
    bgImage: 'images/nanjing/scene_retreat_chaos.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '日军将大炮推上雨花台，向城内肆意开火。',
    bgImage: 'images/nanjing/scene_shelling.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '到了挹江门，36师不让过，说你们这些番号的不应该从这里撤退，必须回城战斗！双方僵持甚至对射！',
    bgImage: 'images/nanjing/scene_yijiangmen_block.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '直到后来人实在太多了，才冲过去。在狭小的城门洞，相互踩死的更是不计其数。',
    bgImage: 'images/nanjing/scene_stampede.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '慌乱和恐惧充斥着整个南京城。战士们自己都很疑惑——怎么上一秒我们还是顶天立地的英雄，此刻就成了慌不择路的溃兵？',
    bgImage: "images/nanjing/map3.jpg",
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '苍天，这是为什么呀？',
    bgImage: 'images/nanjing/scene_why.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '更绝望的是，那么多人到了下关码头——发现没船啊！',
    bgImage: 'images/nanjing/scene_no_boats.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '之前你(唐生智)把所有船都赶去了武汉和江北，做破釜沉舟状。现在要拉回来那么多船，根本来不及！',
    bgImage: 'images/nanjing/ship.jpg',
    characterImage: null
  },

  // ===== 第十八章：坚守到底的英雄们 =====
  {
    speaker: '旁白',
    text: '撤退命令发布之后，有很多军官脱离岗位自己先溜了。我们也不用过于苛责，毕竟他们也曾热血奋战，只是现在心灰意冷了而已。',
    bgImage: 'images/nanjing/scene_retreat_reality.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '渡江的时间是晚上9点，既没有非常早也没有留到最后。因为这场灾难性的撤退，你背上了千古骂名。',
    bgImage: 'images/nanjing/scene_tang_leave.jpg',
    characterImage: 'images/nanjing/tang.jpg'
  },
  {
    speaker: '旁白',
    text: '但又有谁能断定，在接到老蒋撤退指令之前的你，不是真的想和南京城共存亡呢？',
    bgImage: 'images/nanjing/nan.png',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '即便到了这个时刻，仍然有人在英勇作战！',
    bgImage: "images/nanjing/fire.webp",
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '教导总队第二旅参谋主任廖耀湘，没有过江，继续在紫金山上顽强战斗。',
    bgImage: 'images/nanjing/scene_liaoyaoxiang.jpg',
    characterImage: 'images/nanjing/liaoyaoxiang.webp'
  },
  {
    speaker: '旁白',
    text: '教导总队参谋长邱清泉，没有过江，继续在富贵山下安排善后。',
    bgImage: 'images/nanjing/scene_qiuqingquan.jpg',
    characterImage: 'images/nanjing/qiuqingquan.webp'
  },
  {
    speaker: '旁白',
    text: '宪兵副司令萧山令，都已经到了江边，但也没有过江啊！而是带领身边的宪兵部队和追上来的敌军浴血奋战，掩护其他人过江。',
    bgImage: 'images/nanjing/scene_xiaoshanling.jpg',
    characterImage: 'images/nanjing/xiaoshan.webp'
  },
  {
    speaker: '旁白',
    text: '战到13号凌晨，这批宪兵弹尽粮绝，伤亡殆尽。萧山令自己身中数枪，壮烈殉国。',
    bgImage: "images/nanjing/fly.png",
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '断气的时候，半截身体还立在冰冷的江水里。战后萧山令被国民政府追晋为陆军中将。',
    bgImage: 'images/nanjing/scene_xiaoshanling_eternal.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '广东的两支部队——叶肇的66军和邓龙光的83军——遵照命令，从正面勇敢突围！',
    bgImage: 'images/nanjing/scene_guangdong_breakout.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '在冲破太平门的战斗中，159师师长罗策群中将、156师参谋长姚中英少将、160师参谋长司徒非少将、159师477旅副旅长黄纪福少将，全部英勇殉国！',
    bgImage: "images/nanjing/lazhu.webp",
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '最终他们真的杀出了一条血路。但到达安徽的两个军，一共也只剩2000多人。',
    bgImage: 'images/nanjing/scene_survivors.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '还有许许多多的无名英雄。',
    bgImage: 'images/nanjing/scene_unknown_heroes.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '12月12号的一整夜，从水西门到新街口再到紫金山，枪声不断。有多处阵地都是和敌人战斗到了最后一刻。',
    bgImage: 'images/nanjing/scene_night_battle.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '也许这些战士都在心中这样默念：不走了吧，死在这里也不错。',
    bgImage: 'images/nanjing/scene_last_stand.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '有两个坦克兵，接到撤退命令后咽不下这口气，没有离开，而是勇敢地钻入坦克潜伏起来。',
    bgImage: 'images/nanjing/scene_tank_ambush.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '一直等到周围布满了日军，他们突然开火！日军猝不及防，像被割麦子一样成片倒下！',
    bgImage: 'images/nanjing/scene_tank_attack.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '这对日军刚好没有反坦克武器，双方形成僵持。直到后半夜子弹打光了，他们才逃出坦克。',
    bgImage: 'images/nanjing/scene_tank_escape.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '一个战士很快就牺牲了，另一个居然成功跑出了南京城。',
    bgImage: 'images/nanjing/scene_tank_survivor.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '当时的装甲兵总监杜聿明听了他的汇报之后，觉得过于夸张，没信。',
    bgImage: 'images/nanjing/scene_duyuming.jpg',
    characterImage: 'images/nanjing/duyuming.webp'
  },
  {
    speaker: '旁白',
    text: '直到1939年昆仑关战役之后，杜聿明在缴获的日军小册子里看到——他们总结南京战役的教训：有中国人埋伏在废弃的坦克里，给他们造成巨大伤亡。',
    bgImage: 'images/nanjing/scene_japanese_record.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '杜聿明这才知道这事是真的呀！再去找那个战士——得知他就在刚刚结束的昆仑关战役中牺牲了。',
    bgImage: 'images/nanjing/chengzhi.webp',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '那个战士到死也未获得一枚奖章。',
    bgImage: 'images/nanjing/scene_no_medal.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '好莱坞拍过一个电影叫《狂怒》，那是假的。南京城的这个故事，是真的。',
    bgImage: 'images/nanjing/scene_fury_real.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '即便是在城市的尽头下关，也不是所有人都在望江兴叹。很多战士见过江无望，索性重新拿起武器，转身返回继续战斗！',
    bgImage: 'images/nanjing/scene_return_fight.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '12月13号拂晓，在江边，日军已逼近。一堆士兵正围着一个上校军官，求他下命令。',
    bgImage: 'images/nanjing/scene_riverbank.jpg',
    characterImage: null
  },
  {
    speaker: '军医上校',
    text: '我只是一个军医，我不懂军事。',
    bgImage: 'images/nanjing/scene_medic.jpg',
    characterImage: 'images/nanjing/char_medic.png'
  },
  {
    speaker: '士兵们',
    text: '没关系，你就下命令就行！我们不要在屈辱中死去！',
    bgImage: 'images/nanjing/scene_soldiers_plea.jpg',
    characterImage: null
  },
  {
    speaker: '军医上校',
    text: '好！弟兄们，跟鬼子们拼了呀！',
    bgImage: 'images/nanjing/scene_medic_charge.jpg',
    characterImage: 'images/nanjing/char_medic.png'
  },
  {
    speaker: '旁白',
    text: '说完便带着大家向敌人冲去。他们很快就全部牺牲了。',
    bgImage: 'images/nanjing/scene_final_charge.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },

  // ===== 第十九章：南京大屠杀 =====
  {
    speaker: '旁白',
    text: '日军进城后，对战俘和百姓犯下灭绝人性的滔天罪行。',
    bgImage: 'images/nanjing/tusha.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '我把南京大屠杀的几个主犯列出来，大家再记一下——',
    bgImage: 'images/nanjing/scene_criminals.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '第十军司令柳川平助——1945年1月病死。十六师团师团长中岛今朝吾——1945年10月病死。',
    bgImage: 'images/nanjing/liuchuan.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '第六师团师团长谷寿夫——1947年4月在雨花台被枪决。华中方面军司令松井石根——1948年12月在东京被处绞刑。',
    bgImage: 'images/nanjing/gushoufu.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '这4个人都不得好死。',
    bgImage: 'images/nanjing/scene_justice.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '但是南京大屠杀的头号战犯——上海派遣军司令朝香宫鸠彦亲王——却逃脱了审判。',
    bgImage: 'images/nanjing/qinwangshi.webp',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '他在入城前签署了一份阅后即焚的命令——杀掉全部俘虏。朝香宫鸠彦这个畜生活到94岁，活了一般人两辈子的程度。',
    bgImage: 'images/nanjing/scene_prince.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '但无数中国同胞的生命，却被他野蛮地终止在了年轻的时刻。他罪无可赦！罪无可赦！！！',
    bgImage: 'images/nanjing/scene_victims.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '战后美国人为了自己的利益要保护日本皇族，于是朝香宫鸠彦就不用被审判了。',
    bgImage: 'images/nanjing/scene_unfair.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '在国际社会中哪有什么真正的正义啊，实力就是正义。',
    bgImage: 'images/nanjing/scene_reality_harsh.jpg',
    characterImage: null
  },
  {
    speaker: '旁白',
    text: '那时候中国国力弱，说不上话。但现在不同了！',
    bgImage: 'images/nanjing/scene_china_now.jpg',
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'
  },
  {
    speaker: '旁白',
    text: '我们这些子孙辈的，都要帮当年遇难的同胞们记着——我们和日本之间的事情。',
    bgImage: 'images/nanjing/guochi.jpg',
    characterImage: null
  },

  // ===== 结语 =====
  {
    speaker: 'FINALE',
    text: '南京保卫战',
    subText: '虽败犹荣',
    subText2: '那些为国捐躯的英雄们',
    subText3: '永垂不朽',
    bgImage: null,
    characterImage: null,
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3',
    isFinale: true,
    finaleType: 'hero'
  },
  {
    speaker: 'FINALE',
    text: '铭记历史',
    subText: '珍爱和平',
    subText2: '吾辈自强',
    subText3: '复兴中华',
    bgImage: null,
    characterImage: null,
    isFinale: true,
    finaleType: 'future'
  }
];