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
  E1:['Hóa đơn gói in ấn & âm thanh 12 triệu','Chứng minh BTC không biển thủ tiền in ấn và âm thanh.','Hợp đồng tài trợ kèm điều khoản bảo mật (NDA): chỉ được công bố tổng gói, cấm đăng ảnh hóa đơn chi tiết đơn giá.'],
  E2:['Lời Kế toán ("Sổ sách ổn")','Giúp bạn có thông tin phản hồi nhanh ngay buổi sáng.','Đây mới là lời một phía từ người giữ sổ — nếu tiểu ban dưới tự ứng tiền ngoài sổ, bạn rất dễ bị hớ.'],
  E3:['Lời kể của 15 Tình nguyện viên','Cho thấy quy mô thiếu cơm không lớn tới mức 200 người như bài bóc phốt.','15 người chỉ là một nhóm nhỏ quen mặt trong tổng 110 TNV, dễ bỏ sót bức xúc ở các tổ khác.'],
  E4:['Ảnh chụp bảng phân ca','Bác được con số phóng đại "200 người bị ép làm quá giờ".','Chính bức ảnh này cũng ghi rõ có 24 TNV trực ca khuya — nếu lờ đi sẽ tự vạch áo cho người xem lưng.'],
  E5:['Hồ sơ người đăng (cựu thành viên)','Cho thấy người viết bài từng có xích mích cá nhân với BTC.','Chỉ ra hiềm khích cá nhân không hề xóa bỏ được những sai sót có thật trong khâu tổ chức.'],
  E6:['Tin nhắn nội bộ ("Đặt thiếu 30 suất, kệ đi")','Xác định rõ lỗi thiếu cơm bắt nguồn từ khâu hậu cần.','Tung ảnh chụp tin nhắn nội bộ lên mạng sẽ biến thành trò chỉ mặt đổ lỗi cấp dưới, làm rã đội ngũ.']
};

const FT={
  claim_sach:'Khẳng định sớm: "12 triệu đủ hóa đơn, sổ sách minh bạch"',
  claim_nho:'Khẳng định sớm: "Chỉ thiếu một bữa cơm nhỏ"',
  attack_src:'Công kích động cơ cá nhân của người đăng bài',
  hen:'Hẹn công bố đối soát đầy đủ lúc 12h trưa mai',
  cashfix:'Tự ứng tiền túi xử lý cơm & ca trực ngoài sổ',
  nang:'Bị Thầy Hiệu trưởng kiểm duyệt mọi bài đăng',
  blame:'Đổ lỗi công khai cho tiểu ban cấp dưới',
  om:'Thỏa hiệp nhận luôn cả cáo buộc vô căn cứ',
  admit:'Nhận đúng phần trách nhiệm quản lý của mình',
  check_kin:'Giữ cam kết NDA: công bố tổng mục & kiểm hóa đơn kín',
  stand:'Cố chấp bảo vệ phát ngôn cũ dù đã lộ mâu thuẫn',
  pb_lottay:'Đã bác thành công cáo buộc "nhận tiền lót tay"',
  bf_nda:'Làm lộ bảng giá ưu đãi (vi phạm hợp đồng NDA 12 triệu)',
  bf_hen:'Thất hứa mốc hẹn 12h trưa với sinh viên',
  bf_cash:'Lập phiếu hoàn tiền vào "quỹ dự phòng" dù trường không có quỹ này',
  bf_pr:'Dùng ảnh phát cơm đêm lấp liếm câu hỏi về nguồn tiền',
  bf_loc:'Né đối chất các câu hỏi gai góc tại Hội trường C2',
  ad_dung:'Nhận đúng 2 lỗi vận hành & cắt 1 tiết mục để chăm lo TNV',
  ad_om:'Ôm hết mọi cáo buộc kể cả chuyện bịa đặt',
  ad_ne:'Né tránh lời xin lỗi trực diện trước giờ khai mạc'
};
const ftxt=k=>k.slice(0,4)=='bf_E'?'Tự vấp bằng chứng chưa kiểm kỹ: '+CARDS[k.slice(3)][0]:FT[k];

/* ---- KỊCH BẢN CHÍNH ---- */
const L1D={
  A:{l:'1A · Qua phòng BTC rà sổ thu chi cùng Kế toán',t:'Kế toán mở tủ lấy bộ chứng từ gốc của gói tài trợ 12 triệu (in ấn & âm thanh giá ưu đãi đối tác, kèm dấu bảo mật đơn giá) và trấn an bạn: "Sổ chính khớp từng đồng, chỉ là mình chưa cập nhật lên bảng công khai thôi."\n\nTuy nhiên, đến giữa trưa bài bóc phốt trên mạng đã vọt lên 3.000 lượt chia sẻ.',animKey:'ledger',anim:'Đèn bàn bật sáng, Kế toán giải thích bên sổ thu chi và hóa đơn gói 12tr.',e:{dd:1,TT:-1,TD:1,f:['E1','E2']}},
  B:{l:'1B · Ra sảnh hậu cần gặp trực tiếp nhóm TNV',t:'Bạn tìm gặp 15 bạn tình nguyện viên đang dựng trại. Các bạn thẳng thắn kể: "Hôm qua đúng là có một bữa trưa bị hụt cơm và tụi mình phải chia ca trực khuya thật, nhưng con số 200 người bị ép là bịa thêm đó anh." Một bạn gửi cho bạn ảnh chụp bảng phân ca.\n\nĐến giữa trưa, bài bóc phốt vẫn leo lên mốc 3.000 lượt chia sẻ.',animKey:'volunteers',anim:'Bước ra sảnh hậu cần, hai TNV cầm bảng phân ca trực tiếp trao đổi thực tế.',e:{TT:1,TD:1,f:['E3','E4']}},
  C:{l:'1C · Rà nguồn đăng bài và lịch sử chat nội bộ',t:'Đối chiếu văn phong, bạn nhận ra tài khoản ẩn danh rất giống một cựu thành viên từng rời ban trong bất hòa. Nhưng khi kéo lại nhóm chat hậu cần tối qua, bạn sững người trước tin nhắn: "Cơm ngày 2 đặt thiếu mất 30 suất rồi, thôi kệ đi."\n\nĐến giữa trưa, bài bóc phốt đã vọt lên 3.000 lượt chia sẻ.',animKey:'terminal',anim:'Màn hình máy tính trong phòng BTC hiện dòng chat hậu cần "Thiếu 30 suất, kệ đi".',e:{TD:1,f:['E5','E6']}}
};

const L2D={
  X:{l:'2X · Lên tiếng phản bác ngay theo thông tin vừa nắm được',t:'Không muốn tin đồn lan thêm, bạn đứng ra thềm quảng trường phát loa khẳng định ngay dựa trên dữ liệu bước đầu vừa thu được.',animKey:'megaphone_warn',anim:'Nhân vật cầm loa khẳng định trước đám đông, phía dưới bắt đầu xì xào phản ứng.',e:{},x:[
    ['E1',{dd:-2,UT:1,TT:-2,TD:-2,f:['claim_sach','use_E1','bf_E2']},'Bạn tuyên bố: "12 triệu đủ hóa đơn, sổ sách hoàn toàn minh bạch!" như lời Kế toán dặn. Lập tức nhiều TNV ở dưới chất vấn gắt gao chuyện thiếu cơm và trực đêm mà bạn chưa hề nhắc tới.'],
    ['E3',{dd:-1,TT:-1,TD:-2,f:['claim_nho','use_E3','bf_E3']},'Bạn tuyên bố: "Chỉ thiếu đúng một bữa cơm, hoàn toàn không có chuyện ép ca!" Hàng loạt TNV ở các tổ bạn chưa kịp hỏi bắt đầu phản bác gay gắt ngay dưới sân khấu.'],
    ['E5',{dd:1,UT:-2,TT:-2,TD:-3,f:['attack_src','use_E5','bf_E5']},'Bạn đăng bài ám chỉ: "Người tố là cựu thành viên hiềm khích cũ nên cố tình thổi phồng." Dư luận lập tức nổi sóng vì cho rằng BTC công kích cá nhân để né sự thật.']
  ]},
  Y:{l:'2Y · Đăng thông báo tiếp nhận, hẹn 12h trưa mai công bố đối soát',t:'Bạn phát đi một thông báo điềm tĩnh: BTC đã ghi nhận phản ánh, đang đối soát toàn bộ chứng từ lẫn lịch trực và hẹn công bố minh bạch đúng 12h trưa mai. Nhờ có mốc hẹn rõ ràng, làn sóng chia sẻ trên mạng bắt đầu dịu lại.',animKey:'hourglass',anim:'Đồng hồ cát hạ nhiệt độ căng thẳng xuống mức chờ kiểm chứng.',e:{dd:-2,TD:1,f:['hen']},x:[
    ['E1',{UT:1,f:['use_E1']},'Bạn bổ sung thêm: "Gói 12 triệu có đủ hóa đơn gốc, hiện BTC đang rà lại tổng từng đầu mục để công bố."'],
    ['E3',{f:['use_E3']},'Bạn bổ sung thêm: "Đã lắng nghe 15 TNV đầu tiên và đang tiếp tục kiểm tra các tổ hậu cần còn lại."'],
    ['E5',{f:['use_E5']},'Bạn bổ sung thêm: "BTC đang kiểm tra song song cả nội dung phản ánh lẫn nguồn rò rỉ thông tin."']
  ]},
  Z:{l:'2Z · Khoan phát ngôn, tự ứng tiền túi xuống xử lý cơm & ca trực ngay',t:'Thay vì cãi nhau trên mạng, bạn tạm gác bài đăng, chạy thẳng xuống sảnh hậu cần tự ứng tiền túi đặt bù 30 suất cơm, gọi xe chở đồ và sắp xếp lại lịch trực cho anh em.',animKey:'fix_food',anim:'Xe cơm nóng được đẩy tới sảnh TNV, không khí đội ngũ phấn chấn hẳn lên.',e:{TT:1,f:['cashfix']},x:[
    ['E1',{TT:-1},'Tuy nhiên vì lúc sáng chưa hỏi trực tiếp TNV nên cách sắp xếp lại ca trực vẫn hơi lệch nhịp với nhu cầu thực tế.'],
    ['E3',{dd:-1,TD:2},'Nhờ đã nắm đúng tâm lý TNV từ buổi sáng, bạn giải quyết trúng ngay điểm nghẽn giúp sức nóng dư luận hạ xuống mức kiểm soát trước 18h tối.'],
    ['E5',{dd:1,TD:1},'Dù anh em hậu cần đỡ vất vả hơn, việc BTC im lặng suốt cả ngày khiến trang tin sinh viên chuẩn bị lên bài: "BTC im hơi lặng tiếng trước nghi vấn quỹ".']
  ]}
};

const T12={
  nhe:{t:'18:00 tối Thứ Bảy: Nhờ giữ được nhiệt độ dư luận ở mức kiểm soát, Thầy Hiệu trưởng xem nhanh báo cáo rồi gật đầu: "Các em xử lý bước đầu ổn đấy. Tiếp tục chủ động giải quyết dứt điểm và nộp báo cáo tổng cho thầy trước 8h sáng mai."',animKey:'principal_ok',anim:'Thầy Hiệu trưởng gật đầu hài lòng, trao chìa khóa chủ động xử lý.',e:{}},
  nang:{t:'18:00 tối Thứ Bảy: Làn sóng chỉ trích ngoài sân trường vẫn chưa hạ nhiệt. Thầy Hiệu trưởng triệu tập bạn vào văn phòng, nét mặt nghiêm nghị: "Từ giờ phút này, mọi thông cáo của BTC phải trình qua thầy duyệt mới được đăng!"\n\nBạn mất quyền phản ứng nhanh.',animKey:'principal_stamp',anim:'Thầy Hiệu trưởng đóng sầm dấu đỏ CHỜ DUYỆT xuống hồ sơ.',e:{UT:-1,f:['nang']}}
};

const S3D=[
  {id:'3S',l:'Tối Thứ Bảy · Lộ ảnh giấy tay ứng 3 triệu chưa chứng từ',t:'20h tối, mạng xã hội bất ngờ lan truyền ảnh tờ giấy viết tay: "Tiểu ban âm thanh ứng 3 triệu tiền mặt — chưa chứng từ" do nhóm tự ứng không báo trước.\n\nCư dân mạng lập tức vặn ngược: "Sáng vừa vỗ ngực sổ sách minh bạch, giờ lòi đâu ra 3 triệu chi chui thế?"',o:[
    {l:'A · Đăng đính chính rút câu khẳng định ban sáng, hẹn 20h đối chiếu khoản 3tr',t:'Bạn chấp nhận mất mặt trước đám đông, đăng đính chính rút lại câu khẳng định quá sớm hồi sáng và khoanh riêng khoản 3 triệu để đối chiếu minh bạch. Các thành viên thở phào vì bạn không đổ vấy cho cấp dưới.',animKey:'split_clean',anim:'Bảng đối soát minh bạch tách rõ khoản 12tr và khoản 3tr vừa phát sinh.',e:{dd:-1,UT:-1,TT:1,TD:3,f:['admit'],r:['claim_sach']},p:1},
    {l:'B · Tung ảnh hóa đơn gốc 12 triệu lên mạng để chứng minh quỹ chính sạch',t:'Vừa đăng ảnh hóa đơn chi tiết lên để thanh minh, đại diện Nhà tài trợ lập tức gọi điện cảnh cáo vì bạn làm lộ bảng giá ưu đãi (vi phạm hợp đồng NDA) và dọa rút tài trợ! Đã vậy dân mạng vẫn xoáy tiếp vào tờ giấy 3 triệu.',animKey:'receipt_crack',anim:'Hóa đơn 12 triệu xé làm đôi vì làm lộ điều khoản NDA trước mặt Kế toán.',e:{dd:2,UT:-3,TD:-3,LOSS:1,f:['bf_nda'],r:['claim_sach']},p:1},
    {l:'C · Giải thích khoản 3 triệu là do tiểu ban âm thanh tự ứng ngoài sổ BTC',t:'Vừa dứt lời tách trách nhiệm, nhóm kỹ thuật âm thanh tự ái vì cảm thấy bị đem ra làm bia đỡ đạn nên tuyên bố nghỉ ngang; nhà tài trợ cũng bắt đầu nghi ngờ khả năng cầm trịch của bạn.',animKey:'blame_arrow',anim:'Thành viên tiểu ban buồn bã quay lưng bước ra khỏi phòng BTC.',e:{dd:1,UT:-1,TT:-3,TD:-1,LOSS:1,f:['blame'],r:['claim_sach']},p:1}
  ]},
  {id:'3N',l:'Tối Thứ Bảy · 30 TNV tung lịch 24 ca khuya & tin nhắn "kệ đi"',t:'20h tối, một nhóm 30 tình nguyện viên khác bất ngờ đăng danh sách 24 ca trực khuya kèm ảnh chụp tin nhắn hậu cần "đặt thiếu 30 suất, kệ đi", bức xúc tố BTC chỉ hỏi vài người quen rồi bưng bít sự thật.',o:[
    {l:'A · Đăng ảnh bảng phân ca hồi sáng để bác con số 200 người bị ép',t:'Cú phản đòn phản tác dụng nặng nề: chính tấm ảnh bảng phân ca bạn vừa đăng lại phơi bày rõ rành rành 24 ca trực khuya — điều mà ban sáng bạn từng tuyên bố "không có chuyện ép ca"!',animKey:'magnify_trap',anim:'Kính lúp rọi tia đỏ vào dòng "24 TNV TRỰC CA KHUYA" ngay trên bảng phân ca.',e:{dd:2,UT:-2,TT:-2,TD:-3,LOSS:1,f:['bf_E4'],r:['claim_nho']},p:1},
    {l:'B · Xin lỗi vì sáng chỉ hỏi một nhóm nhỏ, mở đối chiếu trực tiếp với các tổ TNV',t:'Bạn nhận lỗi thẳng thắn rằng lúc sáng mình mới nghe từ 15 bạn nên đánh giá thiếu toàn diện, rồi mời đại diện các tổ cùng chốt thẳng số liệu 24 ca khuya và 30 suất cơm thiếu. Không khí căng thẳng dịu xuống rõ rệt.',animKey:'handshake',anim:'Trưởng ban và đại diện TNV đồng thuận bên bảng đối soát minh bạch.',e:{dd:-1,UT:1,TT:1,TD:3,f:['admit'],r:['claim_nho']},p:1},
    {l:'C · Xác nhận tin nhắn "kệ đi" là phát ngôn tự phát của nhóm hậu cần',t:'Lời giải thích vô tình biến thành màn chỉ mặt gọi tên trước toàn trường. Đội hậu cần suy sụp tinh thần, nhiều bạn xin rút khỏi ca trực ngay trong đêm.',animKey:'blame_msg',anim:'Cộng tác viên hậu cần thất vọng quay lưng bỏ đi bên cạnh màn hình chat.',e:{TT:-3,TD:-1,LOSS:1,f:['blame'],r:['claim_nho']},p:1}
  ]},
  {id:'3G',l:'Tối Thứ Bảy · Lộ tin nhắn "kệ đi" kèm tin đồn lót tay âm thanh',t:'20h tối, người đăng ẩn danh tung ảnh tin nhắn hậu cần "đặt thiếu 30 suất, kệ đi" (có thật) rồi khéo léo ghép thêm lời tố bịa đặt: "BTC ăn hoa hồng lót tay bên đơn vị âm thanh."\n\nĐại diện Nhà tài trợ lập tức gọi điện yêu cầu làm rõ ngay trong đêm.',o:[
    {l:'A · Yêu cầu gỡ bài vu khống, khẳng định chuyện cơm nước đã xong xuôi',t:'Chỉ sau 15 phút, ảnh chụp màn hình yêu cầu gỡ bài lan khắp diễn đàn với tiêu đề: "BTC dùng quyền lực bịt miệng người tố cáo!" Tin đồn lót tay càng bùng mạnh hơn.',animKey:'silenced_boom',anim:'Loa phóng thanh nổ sóng đỏ, đám đông và nhà tài trợ đồng loạt phản ứng.',e:{dd:2,UT:-2,TT:-2,TD:-3,LOSS:1,f:['bf_E6'],r:['attack_src']},p:1},
    {l:'B · Lên bài xin lỗi toàn bộ để mọi chuyện êm xuôi trước giờ khai mạc',t:'Vì muốn dĩ hòa vi quý cho xong chuyện, bài xin lỗi chung chung của bạn khiến sinh viên lẫn nhà tài trợ mặc nhiên hiểu rằng BTC đã thừa nhận cả chuyện ăn lót tay.',animKey:'stamp_guilty',anim:'Dấu mộc đỏ giáng xuống trước mặt Nhà tài trợ.',e:{dd:1,UT:-2,TD:-2,LOSS:1,f:['om'],r:['attack_src']},p:1},
    {l:'C · Thừa nhận thẳng lỗi thiếu 30 suất cơm, đối chất trực diện vụ lót tay',t:'Bạn tách rạch ròi trắng đen: nhận trọn trách nhiệm lỗi đặt thiếu 30 suất cơm, đồng thời trưng chứng từ tổng mục và mời Nhà tài trợ đối chất công khai vụ lót tay. Cáo buộc bịa đặt bị bẻ gãy gọn ghẽ.',animKey:'shield_deflect',anim:'Khiên xanh bật sáng bảo vệ uy tín, Nhà tài trợ gật đầu hài lòng.',e:{dd:-2,UT:2,TT:1,TD:3,PB:1,f:['admit','pb_lottay'],r:['attack_src']},p:1}
  ]},
  {id:'3H',l:'Đêm Thứ Bảy · Đúng hạn trưa/tối, đám đông đòi tung hóa đơn gốc 12tr',t:'Đúng mốc hẹn công bố, tổ kiểm tra đã khớp sạch gói tài trợ 12 triệu, xác nhận rõ thiếu 30 suất cơm và 24 ca khuya — chỉ còn duy nhất khoản ứng 3 triệu âm thanh đang đối chiếu.\n\nNhưng dưới phần bình luận, đám đông réo ầm: "Nói suông ai tin? Up hết ảnh hóa đơn gốc 12 triệu lên đây!"',o:[
    {l:'A · Chỉ đăng tổng mục 12tr, mời đại diện TNV vào kiểm hóa đơn kín',t:'Bạn chấp nhận bị vài tài khoản ẩn danh mỉa mai là "giấu bill" để giữ đúng cam kết bảo mật (NDA) với Nhà tài trợ, đồng thời mời đại diện TNV vào phòng BTC soi trực tiếp từng tờ hóa đơn gốc.',animKey:'split_clean',anim:'Đại diện TNV vào phòng BTC cùng kiểm hóa đơn kín bên bảng tổng mục minh bạch.',e:{UT:1,TT:1,TD:3,f:['admit','check_kin'],r:['hen']},p:1},
    {l:'B · Đăng luôn hóa đơn gốc 12tr trước, hẹn công bố tiếp khoản 3tr sau',t:'Vừa bấm đăng ảnh hóa đơn có đủ đơn giá ưu đãi, Nhà tài trợ lập tức gửi văn bản cảnh cáo vi phạm hợp đồng NDA và dọa cắt gói tài trợ ngay lập tức.',animKey:'receipt_crack',anim:'Tờ hóa đơn 12 triệu bị xé đôi ngay trên bàn BTC vì vi phạm NDA.',e:{dd:-1,UT:-2,TD:-2,LOSS:2,f:['bf_nda'],r:['hen']},p:1},
    {l:'C · Xin khất sang 8h sáng mai để gom công bố một thể cả khoản 3 triệu',t:'Vì muốn chờ cho tròn số liệu, bạn vô tình phá vỡ chính mốc hẹn công bố mình đặt ra ban trưa. Trang tin sinh viên lập tức lên bài châm biếm: "BTC lại tiếp tục thất hứa".',animKey:'hourglass_break',anim:'Đồng hồ cát rơi vỡ tan trên sàn phòng BTC.',e:{dd:2,UT:-2,TT:-1,TD:-2,LOSS:1,f:['bf_hen'],r:['hen']},p:1}
  ]},
  {id:'3F',l:'2h sáng Chủ Nhật · Lộ ảnh tờ giấy "Tạm ứng BTC — 2 triệu"',t:'Đêm qua bạn tự móc tiền túi 2 triệu mua bù 30 suất cơm và gọi xe chở đồ, rồi viết tay tờ giấy "Tạm ứng BTC — 2 triệu (chưa hóa đơn)" để sáng tính tiếp.\n\nKhông ngờ ảnh tờ giấy đó bị chụp lén tung lên mạng kèm lời tố: "BTC rút quỹ chi chui 2 triệu!" Phòng Tài chính gọi điện hỏi gấp ngay trong đêm.',o:[
    {l:'A · Lập phiếu quyết toán 2 triệu vào quỹ dự phòng để hợp thức hóa gấp',t:'Phòng Tài chính lập tức bác hồ sơ và chất vấn ngược lại bạn: ngân sách trường hoàn toàn không có quỹ tiền mặt dự phòng — việc lập phiếu khống càng khiến bạn dính nghi án gian lận tài chính!',animKey:'lie_pierce',anim:'Tờ giấy tạm ứng bị chất vấn gắt gao ngay trước mặt Kế toán.',e:{dd:2,UT:-2,TD:-2,LOSS:1,f:['bf_cash'],r:['cashfix']},p:1},
    {l:'B · Tung loạt ảnh TNV nhận cơm lúc 2h sáng, khẳng định chi đúng việc',t:'Dân mạng và Phòng Tài chính không hề hài lòng vì bạn tránh né câu hỏi "tiền ở đâu ra": bạn bị chỉ trích là lấy hình ảnh vất vả của TNV làm lá chắn PR để lấp liếm chuyện sổ sách.',animKey:'magnify_trap',anim:'Bảng báo sinh viên hiện dòng lớn: "LÁ CHẮN PR?! Chưa giải trình nguồn tiền!"',e:{dd:1,UT:-2,TT:-1,TD:-2,LOSS:1,f:['bf_pr'],r:['cashfix']},p:1},
    {l:'C · Xác nhận rõ đó là tiền cá nhân tự ứng ngoài quỹ, tự chịu phần thiếu bill',t:'Bạn trình bày thẳng thắn: 2 triệu là tiền cá nhân bỏ ra xử lý nóng, không rút một đồng nào từ ngân sách nhà trường và bạn tự chịu phần thiếu hóa đơn lẻ. Phòng Tài chính ghi nhận sự minh bạch và gỡ nghi án rút quỹ.',animKey:'receipt_temp',anim:'Bảng đối soát xác nhận tiền cá nhân ngoài quỹ, Kế toán gật đầu.',e:{dd:-1,UT:1,TT:1,TD:3,LOSS:1,f:['admit'],r:['cashfix']},p:1}
  ]}
];

const S4D=[
  {id:'4A',l:'Sáng Chủ Nhật · Hội trường C2: Chất vấn gay gắt vì nhiều phát ngôn mâu thuẫn',t:{v:s=>'09:00 sáng tại Hội trường C2. Hội đồng đối chất đọc lại hàng loạt phát ngôn tiền hậu bất nhất của bạn hôm qua rồi hỏi dồn: "Uy tín đã sứt mẻ thế này, vậy lời tố '+(s.f.pb_lottay?'BTC sửa bảng phân ca sau khi bị lộ':'BTC nhận tiền lót tay bên âm thanh')+' chắc cũng là thật chứ gì?"'},o:[
    {l:'A · Cố giải thích bối cảnh từng phát ngôn cũ để chứng minh BTC không cố ý',t:'Càng sa đà bào chữa cho những câu nói vội hôm qua, bạn càng tự lộ ra thêm lỗ hổng so với giấy tờ đối chiếu khiến hội đồng mất kiên nhẫn.',animKey:'clash_lose',anim:'Không khí Hội trường C2 căng thẳng tột độ, ban chủ tọa lắc đầu thất vọng.',e:{dd:2,UT:-2,TT:-2,TD:-3,LOSS:2,f:['stand'],p:1}},
    {l:'B · Nhận thẳng kỷ luật phần phát ngôn sai cũ, bác bỏ đanh thép cáo buộc mới',t:'Bạn cúi đầu nhận khuyết điểm về những câu nói vội trước đó, rồi chìa ngay bằng chứng gốc bẻ gãy dứt khoát cáo buộc bịa đặt mới. Cả hội trường phải ghi nhận sự sòng phẳng này.',animKey:'shield_deflect',anim:'Khiên xanh bật sáng tại bàn đối chất C2, ban chủ tọa gật đầu.',e:{dd:-1,UT:1,TD:3,PB:1,f:['admit'],p:1}},
    {l:'C · Xin nhận trọn trách nhiệm Trưởng ban cho xong phiên họp để kịp giờ G',t:'Phiên họp kết thúc nhanh thật, nhưng cái giá quá đắt: cáo buộc bịa đặt nghiễm nhiên được ghi vào biên bản như việc bạn đã mặc nhiên thừa nhận.',animKey:'stamp_guilty',anim:'Dấu mộc đỏ đóng sầm ngay trước bàn chủ tọa Hội trường C2.',e:{dd:-1,TD:-2,LOSS:1,f:['om'],p:1}}
  ]},
  {id:'4B',l:'Sáng Chủ Nhật · Hội trường C2: Bị xoáy sâu vào sơ hở hôm trước',t:{v:s=>'09:00 sáng tại Hội trường C2. Đối phương xoáy đúng vào một sơ hở phát ngôn hôm qua của bạn rồi tiện tay gộp luôn cáo buộc mới: "'+(s.f.pb_lottay?'BTC lén sửa bảng phân ca để che giấu lỗi':'BTC nhận tiền lót tay bên âm thanh')+'."'},o:[
    {l:'A · Nhận riêng phần lỗi đã sai hôm trước, kiên quyết không ký biên bản cáo buộc mới',t:'Bạn tách bạch rõ ràng: phần nào hôm trước mình vấp thì nhận và sửa, còn cáo buộc bịa đặt thì nhất quyết đối chất tới cùng không ký biên bản gộp.',animKey:'shield_deflect',anim:'Khiên xanh chắn đòn gộp lỗi, hội đồng đối chất tách riêng hai sự việc.',e:{dd:-1,UT:1,TD:3,PB:1,f:['admit'],p:1}},
    {l:'B · Xin nộp toàn bộ hồ sơ cho hội đồng tự rà soát, xin phép dừng tranh luận',t:'Vì chọn cách im lặng rút lui giữa phiên đối chất, cáo buộc bịa đặt không được bác bỏ kịp thời và bị treo lửng ngay trên biên bản công khai.',animKey:'silence_dark',anim:'Hội trường C2 chìm vào nghi ngờ khi bạn chọn né đối chất.',e:{dd:1,UT:-1,TD:-2,LOSS:1,f:['bf_loc'],p:1}},
    {l:'C · Nhận lỗi quản lý chung cho cả hai việc để giữ hòa khí hội đồng',t:'Bạn cứ nghĩ nhận chung cho êm chuyện, nhưng Nhà tài trợ lại nhìn thấy sự mập mờ không rõ trắng đen và bắt đầu cân nhắc lại việc tiếp tục đồng hành.',animKey:'stamp_guilty',anim:'Dấu mộc đỏ giáng xuống biên bản trước ánh nhìn thất vọng của Nhà tài trợ.',e:{TT:1,TD:-2,LOSS:1,f:['om'],p:1}}
  ]},
  {id:'4C',l:'Sáng Chủ Nhật · Hội trường C2: Đối phương đánh tráo con số 110 TNV',t:'09:00 sáng tại Hội trường C2. Dù sổ sách đã chốt chỉ thiếu 30 suất cơm và có 24 ca trực khuya, đối phương vẫn lớn tiếng gộp số trước micro: "110 TNV bị ép quyền lợi, cộng thêm nghi vấn lót tay âm thanh. Trưởng ban giải thích sao?"',o:[
    {l:'A · Nhận trách nhiệm quản lý toàn bộ vụ việc để bảo vệ thể diện chung',t:'Sự cả nể khiến con số 110 TNV và tin đồn lót tay bị hiểu ngầm là thật. Nhà tài trợ ngồi bàn chủ tọa lập tức sa sầm nét mặt.',animKey:'stamp_guilty',anim:'Dấu mộc đỏ giáng xuống trước mặt Nhà tài trợ và Thầy Hiệu trưởng.',e:{TT:1,TD:-2,LOSS:1,f:['om'],p:1}},
    {l:'B · Chuyển xấp hồ sơ 12tr lên bàn, đề nghị chỉ họp các khoản có hóa đơn',t:'Cách né các câu hỏi về quyền lợi TNV khiến trang tin sinh viên giật tít ngay sau buổi họp: "BTC chỉ chọn trả lời phần có lợi cho mình."',animKey:'silence_dark',anim:'Cả hội trường C2 xì xào trước câu trả lời né tránh.',e:{dd:1,UT:-1,TD:-2,LOSS:1,f:['bf_loc'],p:1}},
    {l:'C · Chốt đúng số 30 suất cơm & 24 ca khuya, bẻ gãy thẳng cáo buộc lót tay',t:'Bạn đưa đúng số liệu đã kiểm chứng ra ánh sáng, bác thẳng việc đánh tráo sang 110 người và đối chất sòng phẳng dập tắt hoàn toàn nghi vấn lót tay trước toàn thể hội trường.',animKey:'scan_clean',anim:'Tia laser xanh quét xác nhận bộ hồ sơ 12 triệu hoàn toàn minh bạch.',e:{dd:-2,UT:2,TT:1,TD:3,PB:1,f:['admit'],p:1}}
  ]}
];

const S5D={
  id:'5',l:'Tối Chủ Nhật · Thông cáo cuối cùng trước giờ khai mạc (Còn 12 giờ)',
  t:'18:00 tối Chủ Nhật, chỉ còn đúng 12 giờ nữa Ngày hội "Kết nối" sẽ mở cổng đón 800 sinh viên. Thầy Hiệu trưởng yêu cầu BTC phát đi thông cáo nhận lỗi công khai cuối cùng để khép lại khủng hoảng.',
  o:[
    {l:'A · Xin lỗi trọn vẹn mọi bức xúc của TNV và giữ nguyên toàn bộ chương trình',t:'Lời xin lỗi nghe rất mát lòng trước mắt, nhưng vì không tách rõ phần đúng – sai, Nhà tài trợ tức giận rời hàng ghế VIP vì cảm thấy BTC ngầm nhận cả tội lót tay.',animKey:'crowd_murmur',anim:'Nhà tài trợ đứng dậy rời hàng ghế VIP trước ánh nhìn xì xào của khán giả.',e:{UT:1,TT:1,TD:-2,LOSS:1,f:['ad_om']}},
    {l:'B · Công bố đúng 2 lỗi vận hành, cắt 1 tiết mục văn nghệ để dồn lực chăm TNV',t:'Bạn nhận lỗi sòng phẳng đúng 2 điểm (thiếu 30 suất cơm và 24 ca trực khuya), đồng thời chấp nhận hy sinh cắt bớt 1 tiết mục để giảm tải và bồi dưỡng lại cho đội ngũ TNV trước giờ khai mạc.',animKey:'stage_sacrifice',anim:'Đèn tiết mục phụ tắt xuống nhường chỗ cho bảng ĐỐI SOÁT MINH BẠCH xanh sáng.',e:{UT:1,TT:1,TD:3,LOSS:1,f:['ad_dung']},x:[['blame',{TT:-1},'Tuy nhiên trưởng nhóm hậu cần vẫn giữ khoảng cách với bạn vì từng bị chỉ mặt đổ lỗi trước toàn trường.']]},
    {l:'C · Chỉ công bố quy trình chăm lo TNV mới và kêu gọi mọi người hướng về khai mạc',t:'Không một lời nhận lỗi trực diện nào được đưa ra. Sinh viên đứng dưới sân khấu lập tức nhận ra BTC đang cố lờ đi trách nhiệm và bắt đầu xì xào bàn tán.',animKey:'crowd_murmur',anim:'Đám đông trước sân khấu C1 xì xào nghi ngờ.',e:{UT:-1,TT:-1,TD:-1,f:['ad_ne']}}
  ]
};

const ENDS=[
  {id:'K1',l:'K1 · Ngày hội bị tạm hoãn ngay trước giờ mở cổng',t:'Sáng khai mạc, thanh rào chắn đóng chặt trước Cổng Parabol. Sau chuỗi quyết định sai lầm làm vỡ niềm tin và vi phạm nguyên tắc tài chính – truyền thông, Nhà trường buộc phải tạm hoãn Ngày hội "Kết nối" để thanh tra toàn diện.',animKey:'end_bad',anim:'Thanh chắn đỏ hạ xuống trước Cổng Parabol, đám đông giải tán.'},
  {id:'K2',l:'K2 · Khai mạc trong cảnh đìu hiu, cắt giảm nửa quy mô',t:'Ngày hội vẫn mở cổng nhưng không khí nặng trĩu: Nhà tài trợ cắt một nửa gói đồng hành, nhiều tình nguyện viên chán nản xin nghỉ, sân khấu Quảng trường C1 thưa thớt ánh đèn và khán giả.',animKey:'end_bad',anim:'Sân khấu C1 tắt một bên đèn, khán giả thưa thớt, Nhà tài trợ quay lưng.'},
  {id:'K3',l:'K3 · Sân khấu sáng đèn nhưng niềm tin rạn vỡ',t:'Vì chọn cách ôm luôn cả những cáo buộc vô căn cứ (hoặc để anh em tình nguyện viên kiệt sức, tổn thương), lời đồn "BTC mập mờ" bị đóng đinh như sự thật. Đội ngũ giữ khoảng cách và nhà tài trợ lặng lẽ rút lui khỏi các mùa sau.',animKey:'end_mid',anim:'Trưởng ban đứng lẻ loi giữa dấu mộc đỏ, các TNV đứng tách xa buồn bã.'},
  {id:'K4',l:'K4 · Đêm khai mạc gượng gạo, khủng hoảng âm ỉ bùng lại',t:'Bạn cố lướt qua lời xin lỗi trực diện để cho kịp giờ G. Chương trình vẫn chạy trong những tiếng xì xào, và chỉ vài ngày sau, loạt bài bóc phốt mới lại bùng lên dữ dội hơn vì gốc rễ mâu thuẫn chưa từng được giải quyết.',animKey:'end_mid',anim:'Bảng tin báo sinh viên đào lại vụ việc ngay bên mép sân khấu xì xào.'},
  {id:'K5',l:'K5 · Khai mạc trót lọt nhưng vẫn để lại vết xước',t:'Ở chặng cuối, bạn đã biết nhận đúng phạm vi lỗi vận hành và dồn lực chăm lo lại cho TNV. Ngày hội diễn ra ấm áp, dù những vấp váp lúc xử lý khủng hoảng ban đầu vẫn để lại một vết xước bài học cho cả Ban Tổ Chức.',animKey:'end_mid',anim:'Sân khấu sáng đèn cùng bảng đối soát minh bạch, TNV giữ thái độ bình tĩnh.'},
  {id:'K6',l:'K6 · Giờ G bùng nổ rực rỡ — Bản lĩnh người cầm trịch!',t:'Quảng trường C1 vỡ òa trong tiếng reo hò của 800 sinh viên và 110 tình nguyện viên! Không giấu giếm cái sai thật (30 suất cơm thiếu, 24 ca trực khuya), không đổ lỗi cho cấp dưới, giữ trọn cam kết bảo mật với Nhà tài trợ và bẻ gãy đanh thép mọi tin đồn vu khống — bạn đã cứu trọn Ngày hội bằng tư duy phản biện sắc bén!',animKey:'end_k6',anim:'Quảng trường C1 bùng nổ pháo giấy, 110 TNV reo hò chúc mừng chiến thắng!'}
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
      E.f.push(...(ex.f||[]));E.r.push(...(ex.r||[]));extra+='\n\n'+tx;
    }
  });
  if(raw.p&&s.f.nang){E.dd=(E.dd||0)+1;extra+='\n(Vì mọi bài đăng đang phải chờ Thầy Hiệu trưởng duyệt trước nên bạn phản hồi chậm thêm 3 tiếng, áp lực dư luận +1.)'}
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
A('R',0,'root','06:00 sáng Thứ Bảy · Sự cố nổ ra (Còn 48 giờ đến Giờ G)',{
  t:'Bạn là Trưởng Ban Tổ Chức Ngày hội "Kết nối" (800 sinh viên, 110 TNV). Chỉ còn 48 giờ nữa là khai mạc, một bài bóc phốt bất ngờ leo lên 1.200 lượt chia sẻ:\n"BTC mập mờ 12 triệu tiền tài trợ, vắt kiệt 200 TNV trực đêm nhịn đói!"\n\nHai nguyên tắc bắt buộc phải nhớ:\n• Quỹ trường KHÔNG có tiền mặt dự phòng.\n• Gói tài trợ in ấn & âm thanh 12 triệu có điều khoản bảo mật (NDA): chỉ được công bố tổng gói, CẤM đăng ảnh hóa đơn chi tiết đơn giá.\n\nThầy phụ trách nhắn gấp: "Em dập gọn trước sáng mai, đừng để bung bét tới mức Thầy Hiệu trưởng phải trực tiếp can thiệp!"',
  animKey:'intro',
  anim:'Trưởng ban đứng ngay Cổng Parabol Bách Khoa, tin tố giác 1.200 share nổ chuông báo động.',
  hidden:'Sự thật nền: Gói tài trợ 12tr có hóa đơn nhưng dính NDA cấm đăng đơn giá; thiếu 30 suất cơm do hậu cần đặt thiếu; có 24 TNV trực ca khuya (không phải 200); tiểu ban âm thanh tự ứng 3tr không báo; trường không có quỹ dự phòng tiền mặt; cáo buộc "nhận lót tay" bịa đặt 100%.'
});
for(const a in L1D){
  A(a,1,'L1',L1D[a].l,L1D[a]);
  for(const b in L2D){
    A(a+b,2,b,L2D[b].l,L2D[b]);
    A(a+b+'E',3,'T12','18:00 tối Thứ Bảy · Văn phòng Hiệu trưởng',{v:s=>s.dn>=6?T12.nang:T12.nhe});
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
