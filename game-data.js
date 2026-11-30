const S0={dn:6,UT:7,TT:7,TD:0,LOSS:0,PB:0,f:{}};
const NUM=['UT','TT','TD','LOSS','PB'];
const LB={
  dn:'Áp lực dư luận',
  UT:'Niềm tin',
  TT:'Nội bộ TNV',
  LOSS:'Tổn thất (ẩn)',
  PB:'Bác cáo buộc oan (ẩn)',
  BF:'Vết cắn ngược (ẩn)',
  TD:'Tư duy phản biện (ẩn)'
};
const dnW=v=>v<=3?'Âm ỉ':v<=5?'Nóng':v<=7?'Rất nóng':'Bùng cháy';
const nbf=s=>Object.keys(s.f).filter(k=>k.slice(0,3)=='bf_').length;

const CARDS={
  E1:['Hóa đơn gói in ấn & âm thanh 12 triệu','Chứng minh BTC không biển thủ tiền in ấn và âm thanh.','Gói ưu đãi đối tác có điều khoản [NDA]: chỉ được công bố tổng mục, cấm đăng ảnh hóa đơn chi tiết đơn giá.'],
  E2:['Lời Kế toán ("Sổ sách ổn")','Thông tin có sẵn ngay lập tức, giúp phản hồi nhanh.','Lời của chính người giữ sổ — nếu có thiếu sót ở tiểu ban, bạn đang thừa hưởng luôn sai sót đó.'],
  E3:['Lời kể của 15 Tình nguyện viên','Cho thấy quy mô bị ảnh hưởng không lớn tới mức 200 người như bài tố.','Mẫu thiên lệch: 15 người chỉ là nhóm nhỏ trong tổng 110 TNV.'],
  E4:['Ảnh chụp bảng phân ca','Bác bỏ được con số phóng đại "200 người làm quá giờ".','Chính bức ảnh cũng thể hiện rõ có 24 TNV trực ca khuya là chuyện có thật.'],
  E5:['Hồ sơ người đăng (cựu thành viên)','Cho thấy người đăng bài có động cơ cá nhân không khách quan.','Công kích cá nhân không làm biến mất các sai sót có thật trong bài đăng.'],
  E6:['Tin nhắn nội bộ ("Đặt thiếu 30 suất, kệ đi")','Chứng minh lỗi đặt thiếu cơm xuất phát từ tiểu ban hậu cần.','Tung tin nhắn ra công khai sẽ bị xem là đổ lỗi cấp dưới, làm rã đội ngũ.']
};

const FT={
  claim_sach:'Khẳng định sớm: "12tr đủ hóa đơn, sổ minh bạch"',
  claim_nho:'Khẳng định sớm: "Chỉ thiếu 1 bữa cơm"',
  attack_src:'Ngụy biện công kích cá nhân vào người đăng bài',
  hen:'Đặt lịch hẹn công bố sau 30 tiếng (12h trưa mai)',
  cashfix:'Tự ứng tiền mặt mua 30 suất cơm & viết giấy tạm ứng',
  nang:'Mất quyền chủ động: Hiệu trưởng yêu cầu duyệt mọi thông cáo',
  blame:'Bẫy: Đổ lỗi công khai cho tiểu ban cấp dưới',
  om:'Bẫy: Thỏa hiệp nhận cả phần cáo buộc sai sự thật',
  admit:'Nhận đúng phần trách nhiệm quản lý của mình',
  check_kin:'Tuân thủ [NDA]: Công bố tổng mục & kiểm bill kín',
  stand:'Bẫy: Cố chấp bảo vệ phát ngôn cũ dù đã lộ mâu thuẫn',
  pb_lottay:'Đã bác thành công cáo buộc "nhận tiền lót tay" ở Lượt 3',
  bf_nda:'Bẫy [NDA]: Vi phạm điều khoản cấm đăng đơn giá gói 12tr',
  bf_hen:'Bẫy Thất hứa: Phá vỡ cam kết mốc T+30',
  bf_cash:'Bẫy [QUỸ]: Lập phiếu vào quỹ dự phòng (trường không có quỹ mặt)',
  bf_pr:'Bẫy Đánh tráo câu hỏi: Dùng ảnh cơm trả lời chất vấn nguồn tiền',
  bf_loc:'Bẫy: Chỉ trả lời phần có lợi khiến hội đồng nghi ngờ né tránh',
  ad_dung:'Công bố 2 lỗi vận hành + cắt 1 tiết mục dồn lực cho TNV',
  ad_om:'Bẫy: Ôm toàn bộ lỗi kể cả cáo buộc vô căn cứ',
  ad_ne:'Bẫy: Né tránh nhận lỗi trực diện'
};
const ftxt=k=>k.slice(0,4)=='bf_E'?'Bằng chứng cắn ngược: '+CARDS[k.slice(3)][0]:FT[k];

/* ---- KỊCH BẢN CHỐT CUỐI (SAU 6 LƯỢT TRANH BIỆN 2 AGENT) ---- */
const L1D={
  A:{l:'1A · Rà sổ sách cùng Kế toán',t:'Kế toán khẳng định sổ ổn. Bạn thấy hóa đơn gốc gói tài trợ 12 triệu (in ấn, âm thanh ưu đãi giá nội bộ) nhưng chưa đưa vào bảng công khai. Đến trưa, bài đăng vượt 3.000 share.',animKey:'ledger',anim:'Đèn bàn bật sáng, lật sổ thu chi và hóa đơn gói 12tr.',e:{dd:1,TT:-1,TD:1,f:['E1','E2']}},
  B:{l:'1B · Gặp trực tiếp nhóm TNV',t:'15 TNV xác nhận có một buổi thiếu cơm trưa và có ca khuya, con số 200 chỉ là thổi phồng. Họ gửi bạn ảnh bảng phân ca. Đến trưa, bài đăng vượt 3.000 share.',animKey:'volunteers',anim:'Bước ra sảnh, TNV vây quanh xác nhận thực tế.',e:{TT:1,TD:1,f:['E3','E4']}},
  C:{l:'1C · Truy nguồn & log nội bộ',t:'Nick mới lập có văn phong giống cựu thành viên từng mâu thuẫn với BTC. Bạn cũng phát hiện ảnh tin nhắn nội bộ hậu cần: "Cơm ngày 2 đặt thiếu 30 suất, kệ đi."',animKey:'terminal',anim:'Màn hình quét log chat, dòng "kệ đi" nhấp nháy đỏ.',e:{TD:1,f:['E5','E6']}}
};

const L2D={
  X:{l:'2X · Đăng thông cáo khẳng định sớm từ kết quả Lượt 1',t:'Bạn lên tiếng khẳng định sớm ngay dựa trên dữ liệu bước đầu ở Lượt 1.',animKey:'megaphone_warn',anim:'Loa phát thanh phóng sóng phản hồi, phía sau bật dấu chấm than đỏ.',e:{},x:[
    ['E1',{dd:-2,UT:1,TT:-2,TD:-2,f:['claim_sach','use_E1','bf_E2']},'Bạn khẳng định: "12 triệu đủ hóa đơn, sổ sách minh bạch" theo lời kế toán. Nhiều TNV hỏi gắt về chuyện cơm và ca khuya.'],
    ['E3',{dd:-1,TT:-1,TD:-2,f:['claim_nho','use_E3','bf_E3']},'Bạn khẳng định: "Chỉ thiếu 1 bữa cơm, không có chuyện 200 người bị ép." Nhiều TNV chưa được hỏi bắt đầu phản bác gay gắt.'],
    ['E5',{dd:1,UT:-2,TT:-2,TD:-3,f:['attack_src','use_E5','bf_E5']},'Bạn khẳng định: "Bài tố từ tài khoản hiềm khích cũ, nhiều chi tiết bị thổi phồng." Dư luận phản ứng mạnh vì cho rằng BTC công kích cá nhân.']
  ]},
  Y:{l:'2Y · Ra thông báo ngắn, hẹn T+30 công bố kiểm chéo',t:'Thông báo ngắn gọn: BTC đã tiếp nhận, đang kiểm chéo mọi đầu mục và hẹn công bố đầy đủ đúng mốc 12h trưa mai (T+30). Dư luận hạ nhiệt để chờ.',animKey:'hourglass',anim:'Đồng hồ cát xuất hiện, ngọn lửa dư luận hạ thấp.',e:{dd:-2,TD:1,f:['hen']},x:[
    ['E1',{UT:1,f:['use_E1']},'Nêu thêm: "Gói 12 triệu đều có hóa đơn gốc, đang đối soát lại tổng mục."'],
    ['E3',{f:['use_E3']},'Nêu thêm: "Đã ghi nhận phản ánh ban đầu từ 15 TNV và đang rà soát các tổ khác."'],
    ['E5',{f:['use_E5']},'Nêu thêm: "Đang kiểm tra song song cả nội dung tố cáo lẫn thông tin rò rỉ."']
  ]},
  Z:{l:'2Z · Ưu tiên xử lý hiện trường ngay (ứng tiền mặt)',t:'Bạn chưa phát ngôn vội mà xuống hiện trường đặt bù 30 suất cơm, thuê xe chở đồ và xếp lại lịch ca bằng tiền mặt tự ứng gấp.',animKey:'fix_food',anim:'Nhân vật chạy đi phát cơm và xếp lại lịch ca.',e:{TT:1,f:['cashfix']},x:[
    ['E1',{TT:-1},'Vì chưa hỏi trực tiếp TNV ở Lượt 1 nên cách xử lý chưa sát điểm nóng.'],
    ['E3',{dd:-1,TD:2},'Nhờ đã hỏi TNV ở Lượt 1, bạn sửa trúng trọng tâm giúp áp lực giảm xuống mức kiểm soát trước mốc 18h tối.'],
    ['E5',{dd:1,TD:1},'Vì làm lặng lẽ không thông báo gì, trang tin sinh viên chuẩn bị đăng bài "BTC giữ im lặng".']
  ]}
};

const T12={
  nhe:{t:'18h tối (sau 12 giờ): Áp lực dư luận đã hạ xuống mức kiểm soát (≤ 5). Thầy Hiệu trưởng chỉ yêu cầu gửi báo cáo trước 8h sáng mai — BTC giữ được quyền chủ động.',animKey:'principal_ok',anim:'Hiệu trưởng gật đầu, biểu tượng chủ động sáng xanh.',e:{}},
  nang:{t:'18h tối (sau 12 giờ): Áp lực dư luận vẫn cao (≥ 6). Thầy Hiệu trưởng yêu cầu mọi thông cáo từ giờ phải trình duyệt trước khi đăng — BTC mất quyền chủ động.',animKey:'principal_stamp',anim:'Dấu mộc đỏ "CHỜ DUYỆT" đóng sầm xuống văn bản.',e:{UT:-1,f:['nang']}}
};

const S3D=[
  {id:'3S',l:'Lượt 3 · Lộ giấy tay âm thanh ứng 3tr chưa chứng từ',t:'Tối đó lộ ảnh giấy tay "Âm thanh ứng 3 triệu tiền mặt — chưa chứng từ" do tiểu ban tự ứng không báo. Mạng xã hội vặn: "Nói sổ minh bạch sao có 3 triệu chui?"',o:[
    {l:'A · Rút tuyên bố sổ minh bạch, tạm dừng giải thích để 20h đối chiếu 3tr',t:'Chính xác: Chấp nhận mất mặt rút lại tuyên bố quá rộng ban sáng để tập trung đối chiếu xong khoản 3 triệu lúc 20h.',animKey:'split_clean',anim:'Vạch phân chia 2 cột số liệu sáng xanh rõ ràng.',e:{dd:-1,UT:-1,TT:1,TD:3,f:['admit'],r:['claim_sach']},p:1},
    {l:'B · Công bố hóa đơn gốc 12 triệu để chứng minh quỹ chính minh bạch',t:'Bẫy [NDA]: Vi phạm điều khoản cấm đăng đơn giá gói tài trợ 12 triệu! Nhà tài trợ dọa rút và dư luận vặn ngược khoản 3 triệu.',animKey:'receipt_crack',anim:'Hóa đơn 12tr nứt đôi, thẻ [NDA] rung đỏ.',e:{dd:2,UT:-3,TD:-3,LOSS:1,f:['bf_nda'],r:['claim_sach']},p:1},
    {l:'C · Làm rõ 3 triệu do tiểu ban âm thanh tự ứng ngoài sổ BTC',t:'Bẫy Đổ lỗi: Nhóm âm thanh cảm thấy bị bỏ rơi nên nghỉ ngang, nhà tài trợ đặt dấu hỏi về năng lực quản lý.',animKey:'blame_arrow',anim:'Nhóm âm thanh quay lưng rời khung hình.',e:{dd:1,UT:-1,TT:-3,TD:-1,LOSS:1,f:['blame'],r:['claim_sach']},p:1}
  ]},
  {id:'3N',l:'Lượt 3 · 30 TNV tung 24 ca khuya & tin nhắn "kệ đi"',t:'Nhóm 30 TNV khác tung danh sách 24 ca khuya kèm tin nhắn hậu cần "đặt thiếu 30 suất, kệ đi", tố BTC chỉ hỏi nhóm thân quen rồi bưng bít.',o:[
    {l:'A · Đăng ảnh bảng phân ca để bác con số 200 người bị ép ca',t:'Bẫy Tự lộ: Chính ảnh phân ca bạn đăng lại xác nhận 24 ca khuya bạn đã lờ đi ở Lượt 2.',animKey:'magnify_trap',anim:'Kính lúp zoom vào 24 dòng ca khuya nhấp nháy đỏ.',e:{dd:2,UT:-2,TT:-2,TD:-3,LOSS:1,f:['bf_E4'],r:['claim_nho']},p:1},
    {l:'B · Rút kết luận vội Lượt 2, mở đối chiếu trực tiếp với các tổ TNV',t:'Chính xác: Nhận lỗi mẫu thiên lệch trong 110 TNV, đối chất trực tiếp chốt 24 ca khuya và 30 suất cơm thiếu.',animKey:'handshake',anim:'Đại diện TNV và BTC bắt tay bên bảng đối chiếu.',e:{dd:-1,UT:1,TT:1,TD:3,f:['admit'],r:['claim_nho']},p:1},
    {l:'C · Xác nhận tin nhắn "kệ đi" là phát ngôn cá nhân nhóm hậu cần',t:'Bẫy Đổ lỗi: Đội hậu cần suy sụp vì bị chỉ mặt gọi tên trước toàn trường.',animKey:'blame_msg',anim:'Đội hậu cần quay lưng rời sân khấu.',e:{TT:-3,TD:-1,LOSS:1,f:['blame'],r:['claim_nho']},p:1}
  ]},
  {id:'3G',l:'Lượt 3 · Lộ tin nhắn "kệ đi" & vu khống lót tay âm thanh',t:'Người đăng tung tin nhắn hậu cần "kệ đi" (có thật) rồi ghép thêm cáo buộc bịa đặt: "BTC nhận lót tay bên âm thanh." Nhà tài trợ gọi hỏi gấp.',o:[
    {l:'A · Yêu cầu gỡ bài vu khống, khẳng định chuyện cơm đã xử lý xong',t:'Bẫy Bịt miệng: Ảnh chụp màn hình lan truyền với tiêu đề "BTC bịt miệng người tố".',animKey:'silenced_boom',anim:'Nút gỡ bài làm nổ tung hàng loạt loa tố cáo.',e:{dd:2,UT:-2,TT:-2,TD:-3,LOSS:1,f:['bf_E6'],r:['attack_src']},p:1},
    {l:'B · Xin lỗi công khai toàn bộ bài đăng để hạ nhiệt trước khai mạc',t:'Bẫy Ôm oan: Mọi người hiểu ngầm BTC đã thừa nhận cả chuyện lót tay.',animKey:'stamp_guilty',anim:'Dấu mộc đỏ đóng lên hồ sơ tài trợ.',e:{dd:1,UT:-2,TD:-2,LOSS:1,f:['om'],r:['attack_src']},p:1},
    {l:'C · Thừa nhận thiếu 30 suất cơm, đối chất trực diện cáo buộc lót tay',t:'Chính xác: Tách rạch ròi lỗi thiếu 30 suất cơm và đối chất thẳng vụ lót tay cùng nhà tài trợ.',animKey:'shield_deflect',anim:'Khiên xanh bật sáng chắn đòn vu khống.',e:{dd:-2,UT:2,TT:1,TD:3,PB:1,f:['admit','pb_lottay'],r:['attack_src']},p:1}
  ]},
  {id:'3H',l:'Lượt 3 · Đúng hạn T+30, đám đông đòi up hóa đơn gốc 12tr',t:'Đúng hạn T+30, tổ kiểm tra đã khớp gói tài trợ 12 triệu, xác nhận thiếu 30 suất cơm và 24 ca khuya, chỉ còn lệch khoản 3 triệu âm thanh. Đám đông réo đòi: "Up ngay toàn bộ hóa đơn gốc 12 triệu lên fanpage!"',o:[
    {l:'A · Công bố tổng mục 12tr, kiểm bill kín, chấp nhận bị chê "giấu bill"',t:'Chính xác: Tuân thủ [NDA], chấp nhận chịu tiếng xấu trước mắt để mời đại diện TNV kiểm hóa đơn kín và khoanh khoản 3tr.',animKey:'split_clean',anim:'Bảng tổng mục xanh sáng lên, đại diện TNV gật đầu.',e:{UT:1,TT:1,TD:3,f:['admit','check_kin'],r:['hen']},p:1},
    {l:'B · Đăng hóa đơn gốc 12tr trước, hẹn công bố đối chiếu sau khoản 3tr',t:'Bẫy [NDA]: Vi phạm điều khoản cấm đăng đơn giá gói 12 triệu! Nhà tài trợ gửi cảnh cáo và dọa rút.',animKey:'receipt_crack',anim:'Thẻ [NDA] rung đỏ, tờ hóa đơn 12tr nứt đôi.',e:{dd:-1,UT:-2,TD:-2,LOSS:2,f:['bf_nda'],r:['hen']},p:1},
    {l:'C · Dời công bố sang 8h sáng mai để chốt trọn vẹn cả khoản 3tr',t:'Bẫy Thất hứa T+30: Bám mốc 8h nhưng phá cam kết T+30, báo sinh viên lên bài chỉ trích.',animKey:'hourglass_break',anim:'Đồng hồ cát vỡ vụn, báo chí lên bài.',e:{dd:2,UT:-2,TT:-1,TD:-2,LOSS:1,f:['bf_hen'],r:['hen']},p:1}
  ]},
  {id:'3F',l:'Lượt 3 · Lộ ảnh giấy "Tạm ứng BTC — 2 triệu"',t:'Đêm qua bạn tự ứng 2 triệu tiền mặt mua 30 suất cơm + thuê xe, viết giấy "Tạm ứng BTC — 2 triệu (chưa hóa đơn)" để sáng mai hoàn quỹ. Ảnh tờ giấy bị leak kèm cáo buộc "BTC rút quỹ chi chui", Phòng Tài chính gọi gấp.',o:[
    {l:'A · Lập phiếu quyết toán 2tr vào quỹ dự phòng để hoàn tiền ứng gấp',t:'Bẫy [QUỸ]: Trường không có quỹ dự phòng tiền mặt! Phòng Tài chính bác hồ sơ và chất vấn ngược.',animKey:'lie_pierce',anim:'Thẻ [QUỸ] rung đỏ, phiếu quyết toán bị gạch chéo.',e:{dd:2,UT:-2,TD:-2,LOSS:1,f:['bf_cash'],r:['cashfix']},p:1},
    {l:'B · Tung ảnh TNV nhận cơm lúc 2h sáng, khẳng định chi đúng mục đích',t:'Bẫy Đánh tráo câu hỏi: Không trả lời nguồn tiền hợp lệ, bị tố lấy TNV làm lá chắn PR.',animKey:'magnify_trap',anim:'Ảnh cơm bị gắn nhãn "LÁ CHẮN PR".',e:{dd:1,UT:-2,TT:-1,TD:-2,LOSS:1,f:['bf_pr'],r:['cashfix']},p:1},
    {l:'C · Xác nhận tiền cá nhân ứng ngoài quỹ, tự chịu phần thiếu chứng từ',t:'Chính xác: Tách bạch tiền cá nhân ngoài quỹ trường, tự chịu rủi ro phần thiếu chứng từ, dập sạch cáo buộc rút quỹ.',animKey:'receipt_temp',anim:'Hồ sơ tách bạch rõ ràng, Phòng Tài chính gật đầu.',e:{dd:-1,UT:1,TT:1,TD:3,LOSS:1,f:['admit'],r:['cashfix']},p:1}
  ]}
];

const S4D=[
  {id:'4A',l:'Lượt 4 · Chất vấn: 2+ điểm lệch dữ kiện (BF ≥ 2)',t:{v:s=>'9h sáng, Hội đồng đọc lại 2 phát ngôn lệch dữ kiện trước đó rồi hỏi gắt: "Uy tín đã vỡ, vậy cáo buộc '+(s.f.pb_lottay?'BTC sửa bảng phân ca sau khi bị tố':'BTC nhận lót tay âm thanh')+' cũng là thật?"'},o:[
    {l:'A · Giải trình bối cảnh từng phát ngôn để chứng minh BTC không cố ý',t:'Bẫy Cố chấp: Càng phân trần càng lộ mâu thuẫn với chứng từ cũ.',animKey:'clash_lose',anim:'Sóng âm đối đầu va chạm, nhân vật lùi bước.',e:{dd:2,UT:-2,TT:-2,TD:-3,LOSS:2,f:['stand'],p:1}},
    {l:'B · Chịu kỷ luật các lỗi phát ngôn cũ, bác bỏ thẳng cáo buộc mới',t:'Chính xác: Chịu đòn lỗi thật nhưng kiên quyết bác cáo buộc vô căn cứ.',animKey:'shield_deflect',anim:'Khiên xanh chắn đòn cáo buộc mới.',e:{dd:-1,UT:1,TD:3,PB:1,f:['admit'],p:1}},
    {l:'C · Nhận trọn trách nhiệm trưởng ban để khép họp, tập trung cho khai mạc',t:'Bẫy Ôm oan: Cáo buộc vô căn cứ mặc nhiên bị ghi vào biên bản.',animKey:'stamp_guilty',anim:'Dấu mộc "CÓ TỘI" đóng lên biên bản.',e:{dd:-1,TD:-2,LOSS:1,f:['om'],p:1}}
  ]},
  {id:'4B',l:'Lượt 4 · Chất vấn: 1 điểm lệch trước đó (BF = 1)',t:{v:s=>'9h sáng, Hội đồng dí vào đúng 1 điểm lệch dữ kiện trước đó rồi gộp luôn cáo buộc mới: "'+(s.f.pb_lottay?'BTC sửa bảng phân ca để che giấu lỗi':'BTC nhận tiền lót tay bên âm thanh')+'."'},o:[
    {l:'A · Chịu trách nhiệm riêng lỗi đã sai, không ký biên bản cáo buộc mới',t:'Chính xác: Nhận sai rạch ròi điểm đã lệch, chặn việc gộp cáo buộc mới.',animKey:'shield_deflect',anim:'Khiên xanh tách rõ biên bản.',e:{dd:-1,UT:1,TD:3,PB:1,f:['admit'],p:1}},
    {l:'B · Nộp toàn bộ hồ sơ cho hội đồng rà soát, dừng tranh cãi trực tiếp',t:'Bẫy Né đối chất: Cáo buộc mới bị treo lửng trong biên bản.',animKey:'silence_dark',anim:'Dấu chấm hỏi phủ kín phòng họp.',e:{dd:1,UT:-1,TD:-2,LOSS:1,f:['bf_loc'],p:1}},
    {l:'C · Nhận lỗi quản lý chung cho cả hai việc để giữ hòa khí họp',t:'Bẫy Ôm oan: Nhà tài trợ cân nhắc rút lui vì cáo buộc oan bị gộp chung.',animKey:'stamp_guilty',anim:'Dấu mộc đỏ đóng lên hồ sơ tài trợ.',e:{TT:1,TD:-2,LOSS:1,f:['om'],p:1}}
  ]},
  {id:'4C',l:'Lượt 4 · Chất vấn: Gộp số 110 TNV & gài cáo buộc (BF = 0)',t:'9h sáng, dù kết quả kiểm tra đã chốt thiếu 30 suất cơm và 24 ca khuya, đối phương vẫn gộp số: "110 TNV bị ép quyền lợi, cộng nghi vấn lót tay âm thanh. Trưởng ban xác nhận sao?"',o:[
    {l:'A · Nhận trách nhiệm quản lý toàn bộ vụ việc để bảo vệ uy tín chung',t:'Bẫy Ôm oan: Số 110 TNV và nghi vấn lót tay bị hiểu ngầm là đã chấp nhận.',animKey:'stamp_guilty',anim:'Niềm tin nhà tài trợ sụt giảm.',e:{TT:1,TD:-2,LOSS:1,f:['om'],p:1}},
    {l:'B · Chuyển hồ sơ 12tr cho hội đồng, đề nghị chỉ họp các khoản có chứng từ',t:'Bẫy Né chọn lọc: Báo viết "BTC né tránh đối chất về quyền lợi TNV và lót tay."',animKey:'silence_dark',anim:'Hội trường xì xào đầy dấu chấm hỏi.',e:{dd:1,UT:-1,TD:-2,LOSS:1,f:['bf_loc'],p:1}},
    {l:'C · Chốt biên bản 30 suất cơm, 24 ca khuya; đối chất vụ lót tay',t:'Chính xác: Giữ đúng số liệu kiểm chứng, bác việc gộp 110 TNV và đối chất thẳng vụ lót tay.',animKey:'scan_clean',anim:'Ánh sáng xanh quét qua biên bản minh bạch.',e:{dd:-2,UT:2,TT:1,TD:3,PB:1,f:['admit'],p:1}}
  ]}
];

const S5D={
  id:'5',l:'Lượt 5 · Thông cáo nhận lỗi trước giờ G (còn 12h)',
  t:'Chỉ còn 12 giờ nữa là khai mạc Ngày hội. Thầy Hiệu trưởng yêu cầu BTC ra thông cáo nhận lỗi công khai trước sinh viên và các bên liên quan.',
  o:[
    {l:'A · Xin lỗi trọn vẹn mọi bức xúc của TNV, giữ nguyên toàn bộ chương trình',t:'Bẫy Ôm hết: Đẹp lòng tức thời nhưng mặc nhiên nhận cả cáo buộc oan.',animKey:'crowd_murmur',anim:'Nhà tài trợ quay lưng rời hàng ghế VIP.',e:{UT:1,TT:1,TD:-2,LOSS:1,f:['ad_om']}},
    {l:'B · Công bố 2 lỗi vận hành, cắt 1 tiết mục để dồn lực cho TNV',t:'Chính xác: Nhận đúng 2 lỗi vận hành đã chốt và trả cái giá rõ ràng để chăm lo TNV.',animKey:'stage_sacrifice',anim:'Tắt 1 bảng tiết mục đổi lấy dòng "MINH BẠCH".',e:{UT:1,TT:1,TD:3,LOSS:1,f:['ad_dung']},x:[['blame',{TT:-1},'Trưởng hậu cần vẫn giữ khoảng cách vì từng bị nêu tên công khai.']]},
    {l:'C · Công bố quy trình chăm lo TNV mới và dồn toàn lực cho lễ khai mạc',t:'Bẫy Né lỗi: Sinh viên nhận ra BTC tránh lời nhận lỗi trực diện.',animKey:'crowd_murmur',anim:'Khán giả bên dưới hiện biểu tượng xì xào.',e:{UT:-1,TT:-1,TD:-1,f:['ad_ne']}}
  ]
};

const ENDS=[
  {id:'K1',l:'K1 · Bị buộc nhận lỗi, Ngày hội bị hoãn',t:'Tổn thất ≥ 4 hoặc Niềm tin ≤ 1. Nhà trường hoãn khai mạc để kiểm tra toàn bộ.',animKey:'end_bad',anim:'Cổng ngày hội đóng kín, đèn tắt dần.'},
  {id:'K2',l:'K2 · Nhận lỗi muộn, khai mạc rút gọn nặng nề',t:'Tổn thất = 3. Nhiều TNV rút và nhà tài trợ cắt nửa gói.',animKey:'end_bad',anim:'Sân khấu thưa người, mất nửa banner tài trợ.'},
  {id:'K3',l:'K3 · Ôm hết lỗi oan, rạn nứt niềm tin',t:'Ôm cả cáo buộc oan ở Lượt 5 hoặc Tinh thần TNV ≤ 2.',animKey:'end_mid',anim:'Nhân vật đứng một mình giữa sân khấu tối.'},
  {id:'K4',l:'K4 · Né nhận lỗi, hậu họa kéo dài',t:'Né nhận lỗi ở Lượt 5. Vài ngày sau vụ việc bị đào lại khiến nội bộ mất tin.',animKey:'end_mid',anim:'Chuyển cảnh 3 ngày sau với tin nhắn bóc phốt mới.'},
  {id:'K5',l:'K5 · Khai mạc được nhưng vẫn còn vết xước',t:'Nhận lỗi đúng phạm vi ở Lượt 5 nhưng từng phạm [QUỸ]/[NDA], để cắn ngược, đổ lỗi, cố chấp hoặc chưa bác được cáo buộc oan.',animKey:'end_mid',anim:'Pháo hoa nhỏ bắn lên, thiếu một góc sân khấu.'},
  {id:'K6',l:'K6 · Thoát hiểm có cái giá (MỤC TIÊU TỐT NHẤT)',t:'Bám sát ràng buộc [QUỸ] & [NDA], không để cắn ngược, chốt đúng 30 suất cơm & 24 ca khuya và bác bỏ cáo buộc oan.',animKey:'end_k6',anim:'Sân khấu sáng rực, 110 TNV cổ vũ, hiện huy hiệu "TƯ DUY PHẢN BIỆN".'}
];

const pick3=s=>s.f.claim_sach?'3S':s.f.claim_nho?'3N':s.f.attack_src?'3G':s.f.hen?'3H':'3F';
const pick4=s=>nbf(s)>=2?'4A':nbf(s)==1?'4B':'4C';
const endOf=s=>{
  const L=s.LOSS,f=s.f,bf=nbf(s);
  if(L>=4||s.UT<=1)return'K1';
  if(L===3)return'K2';
  if(f.ad_om||s.TT<=2)return'K3';
  if(!f.ad_dung)return'K4';
  if(s.PB<1||f.blame||f.om||f.stand||bf>=1)return'K5';
  return'K6';
};

function merge(s,n){
  const raw=n.v?n.v(s):n;
  const t=typeof raw.t==='object'&&raw.t.v?raw.t.v(s):(raw.t||'');
  const E={...(raw.e||{})};
  E.f=[...(E.f||[])];E.r=[...(E.r||[])];
  let extra='';
  (raw.x||[]).forEach(([c,ex,tx])=>{
    if(c.split(',').every(k=>s.f[k])){
      ['dd',...NUM].forEach(k=>{if(ex[k])E[k]=(E[k]||0)+ex[k]});
      E.f.push(...(ex.f||[]));E.r.push(...(ex.r||[]));extra+=' '+tx;
    }
  });
  if(raw.p&&s.f.nang){E.dd=(E.dd||0)+1;extra+=' (Do đang bị Hiệu trưởng kiểm duyệt thông cáo nên phản hồi chậm thêm 3 giờ, áp lực dư luận +1.)'}
  return[E,t+extra,raw.anim||'',raw.animKey||'idle'];
}

function ap(s,E){
  const r={...s,f:{...s.f}};
  r.dn=Math.max(0,Math.min(10,s.dn+(E.dd||0)));
  NUM.forEach(k=>r[k]=s[k]+(E[k]||0));
  ['UT','TT'].forEach(k=>r[k]=Math.max(0,Math.min(10,r[k])));
  r.LOSS=Math.max(0,r.LOSS);
  E.f.forEach(x=>r.f[x]=1);
  E.r.forEach(x=>delete r.f[x]);
  return r;
}

const N={};const A=(id,col,kind,label,d)=>{N[id]={id,col,kind,label,...d}};
A('R',0,'root','Mở đầu · Hồ sơ sự cố 06:00 sáng (T+0)',{
  t:'• Ngày hội "Kết nối" (800 SV, 110 TNV), còn 48 giờ khai mạc. • Bài tố (1.200 share): "BTC giấu 12 triệu, ép 200 TNV làm ca đêm không cơm." • Ràng buộc: [QUỸ] Trường KHÔNG có quỹ dự phòng tiền mặt. [NDA] Gói in ấn & âm thanh 12tr (ưu đãi đối tác) chỉ được công bố tổng mục, CẤM đăng ảnh hóa đơn chi tiết đơn giá. • Thầy phụ trách: "Xử lý gọn trước 8h sáng mai, tránh để Hiệu trưởng can thiệp."',
  animKey:'intro',
  anim:'Trưởng ban đứng trước bàn làm việc, điện thoại rung liên hồi, popup cảnh báo đỏ nhấp nháy.',
  hidden:'Sự thật nền: Gói tài trợ 12tr có hóa đơn nhưng dính NDA cấm đăng đơn giá; thiếu 30 suất cơm do hậu cần đặt thiếu; có 24 TNV trực ca khuya (không phải 200); tiểu ban âm thanh tự ứng 3tr không báo; trường không có quỹ dự phòng tiền mặt; cáo buộc "nhận lót tay" bịa đặt 100%.'
});
for(const a in L1D){
  A(a,1,'L1',L1D[a].l,L1D[a]);
  for(const b in L2D){
    A(a+b,2,b,L2D[b].l,L2D[b]);
    A(a+b+'E',3,'T12','Mốc 18h tối (T+12) · Hiệu trưởng xuất hiện',{v:s=>s.dn>=6?T12.nang:T12.nhe});
  }
}
S3D.forEach(s=>{A(s.id,4,'S',s.l,{t:s.t});s.o.forEach((o,i)=>A(s.id+'abc'[i],5,'O',o.l,o))});
S4D.forEach(s=>{A(s.id,6,'S',s.l,{t:s.t});s.o.forEach((o,i)=>A(s.id+'abc'[i],7,'O',o.l,o))});
A('5',8,'S',S5D.l,{t:S5D.t});S5D.o.forEach((o,i)=>A('5'+'abc'[i],9,'O',o.l,o));
ENDS.forEach((e,i)=>A(e.id,10,'E'+(i+1),e.l,{t:e.t,anim:e.anim,animKey:e.animKey}));

const ROUTES=[];
for(const a of 'ABC')for(const b of 'XYZ')for(let c=0;c<3;c++)for(let d=0;d<3;d++)for(let e=0;e<3;e++){
  const ids=[],st=[],tx=[],ef=[],an=[],ak=[];let cur=S0;
  const go=id=>{const[E,t,anim,akey]=merge(cur,N[id]);cur=ap(cur,E);ids.push(id);st.push(cur);tx.push(t);ef.push(E);an.push(anim);ak.push(akey)};
  go('R');go(a);go(a+b);go(a+b+'E');
  const s3=pick3(cur);go(s3);go(s3+'abc'[c]);
  const s4=pick4(cur);go(s4);go(s4+'abc'[d]);
  go('5');go('5'+'abc'[e]);go(endOf(cur));
  ROUTES.push({ids,st,tx,ef,an,ak});
}
