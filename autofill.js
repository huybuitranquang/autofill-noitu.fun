// VIỆT NGỮ AUTO-FILL V1.1 — NOITU.FUN / VUA TIẾNG VIỆT
// Xin quyền một lần khi chạy. AUTO ưu tiên Trợ năng, OCR đọc bổ sung.

"auto";
auto.waitFor();

// ---------------- 1. KHO 8.152 TỪ GHÉP & TỪ LÁY 2 TIẾNG CHUẨN (4 GÓI < 25KB) ----------------
var CURATED_VTV = [
  "lượng mưa|lượng nước mưa đo được tại một nơi trong một khoảng thời gian",
  "chặng đường|một đoạn đường hành trình đã đi hoặc phải vượt qua",
  "chặn đường|đứng hoặc đặt vật ngang lối ngăn không cho đi qua",
  "nuôi lớn|chăm sóc cho ăn uống sinh vật phát triển lớn lên trưởng thành",
  "thức ăn|đồ ăn thực phẩm cung cấp dinh dưỡng",
  "thức uống|đồ uống nước giải khát",
  "thức giấc|tỉnh dậy sau khi ngủ",
  "thức tỉnh|tỉnh ngộ nhận ra điều đúng đắn",
  "nam cực|vùng đất lạnh giá băng tuyết điểm cực nam trái đất",
  "bắc cực|vùng băng tuyết lạnh giá điểm cực bắc trái đất",
  "nam cao|nhà văn hiện thực tác giả chí phèo lão hạc",
  "lẽo đẽo|đi theo sát phía sau không rời",
  "lùng bắt|truy tìm ráo riết để bắt giữ",
  "sao lưu|tạo bản sao dữ liệu dự phòng máy tính",
  "lưu thông|di chuyển qua lại thuận lợi tiền tệ hàng hóa",
  "lưu trữ|cất giữ bảo quản tài liệu dữ liệu lâu dài",
  "lưu hành|được phép dùng rộng rãi chính thức",
  "lưu niệm|giữ lại làm kỷ niệm đáng nhớ",
  "lưu luyến|bịn rịn quyến luyến không nỡ rời xa",
  "lưu giữ|giữ gìn bảo tồn không để mất",
  "hạnh phúc|trạng thái vui vẻ mãn nguyện sung sướng",
  "hạnh kiểm|phẩm chất đạo đức tư cách học sinh",
  "hạnh nhân|hạt quả cây hạnh dùng làm thực phẩm",
  "đức hạnh|đạo đức phẩm hạnh tốt đẹp con người",
  "bất hạnh|không may mắn gặp điều đau khổ",
  "vinh hạnh|tự hào may mắn vinh dự đón nhận",
  "hân hạnh|vui mừng lấy làm vinh dự gặp gỡ",
  "phúc hậu|hiền từ giàu lòng thương người",
  "phúc đức|điều tốt lành do ăn ở hiền lành",
  "phúc lợi|quyền lợi vật chất tinh thần tập thể",
  "tâm huyết|tấm lòng tha thiết hết mình công việc",
  "tâm đắc|rất lấy làm ưng ý thấm thía",
  "tâm sự|nỗi lòng thầm kín chia sẻ cùng nhau",
  "tâm lý|trạng thái tinh thần ý nghĩ tình cảm",
  "tâm hồn|thế giới nội tâm tình cảm con người",
  "tâm linh|thiêng liêng tín ngưỡng tôn giáo",
  "thiện tâm|lòng tốt luôn hướng về điều thiện",
  "lương tâm|ý thức đạo đức tự phán xét đúng sai",
  "tận tâm|hết lòng hết sức vì công việc",
  "quyết tâm|ý chí kiên định hướng tới mục tiêu",
  "đồng tâm|cùng chung một lòng một ý chí",
  "yên tâm|không còn lo lắng băn khoăn",
  "quan tâm|chú ý chăm sóc thường xuyên",
  "trung tâm|vị trí ở giữa nơi tập trung chính",
  "nhân ái|yêu thương con người giàu lòng trắc ẩn",
  "nhân hậu|hiền lành giàu lòng thương người",
  "nhân từ|khoan dung độ lượng thương người",
  "nhân đạo|tôn trọng bảo vệ con người",
  "nhân cách|phẩm chất đạo đức giá trị một người",
  "nhân phẩm|giá trị tinh thần làm nên con người",
  "nhân tài|người có tài năng xuất sắc",
  "nhân dân|đông đảo người dân đất nước",
  "nhân loại|toàn thể loài người thế giới",
  "nhân viên|người làm việc trong cơ quan tổ chức",
  "nhân chứng|người chứng kiến sự việc xảy ra",
  "nhân vật|đối tượng được miêu tả trong tác phẩm",
  "công nhân|người lao động ngành công nghiệp nhà máy",
  "nông dân|người làm nghề nông ruộng đồng",
  "bệnh nhân|người đang điều trị bệnh viện",
  "vĩ nhân|người có công lao tài năng vĩ đại",
  "ân nhân|người có ơn giúp đỡ lớn",
  "học tập|rèn luyện thu nhận kiến thức kỹ năng",
  "học hành|học và thực hành kiến thức",
  "học hỏi|tìm tòi hỏi han để biết thêm",
  "học sinh|người đang theo học trường phổ thông",
  "học giả|nhà nghiên cứu có tri thức uyên bác",
  "học bổng|khoản tiền thưởng khuyến khích học tập",
  "đại học|bậc học cao sau trung học phổ thông",
  "tiểu học|bậc học đầu tiên hệ thống giáo dục",
  "trung học|bậc học giữa tiểu học và đại học",
  "tự học|tự mình rèn luyện tìm hiểu kiến thức",
  "du học|đi học tập đào tạo ở nước ngoài",
  "khoa học|hệ thống tri thức quy luật tự nhiên xã hội",
  "văn học|nghệ thuật ngôn từ phản ánh cuộc sống",
  "toán học|khoa học nghiên cứu số lượng hình học",
  "trí tuệ|khả năng nhận thức suy xét sáng tạo",
  "trí thức|người lao động trí óc có chuyên môn",
  "trí nhớ|khả năng ghi nhớ lưu giữ thông tin",
  "thông minh|nhạy bén lanh lợi hiểu nhanh",
  "sáng tạo|tạo ra giá trị mới vật chất tinh thần",
  "tài năng|năng lực xuất sắc trong một lĩnh vực",
  "thiên tài|người có tài năng bẩm sinh kiệt xuất",
  "trạng nguyên|danh hiệu đỗ đầu khoa thi đình phong kiến",
  "bảng nhãn|danh hiệu đỗ thứ hai kỳ thi đình",
  "thám hoa|danh hiệu đỗ thứ ba kỳ thi đình",
  "quốc gia|đất nước có chủ quyền lãnh thổ riêng",
  "quốc tế|quan hệ giữa các nước thế giới",
  "quốc kỳ|lá cờ tượng trưng cho một đất nước",
  "quốc ca|bài hát chính thức của một quốc gia",
  "quốc hội|cơ quan quyền lực nhà nước cao nhất",
  "quốc phòng|giữ gìn bảo vệ đất nước biên cương",
  "tổ quốc|đất nước nơi ông cha xây dựng truyền lại",
  "gia đình|cha mẹ con cái gắn bó hôn nhân huyết thống",
  "gia phả|sổ ghi chép các thế hệ dòng họ",
  "bình yên|yên ổn không có biến động nguy hiểm",
  "bình an|yên lành khỏe mạnh không gặp trắc trở",
  "bình tĩnh|giữ được sự điềm tĩnh trước biến cố",
  "bình đẳng|ngang hàng nhau về quyền lợi nghĩa vụ",
  "bình minh|lúc mặt trời mới mọc buổi sáng",
  "hoàng hôn|lúc mặt trời lặn vào buổi chiều tà",
  "hòa bình|trạng thái không có chiến tranh êm ấm",
  "công bằng|đúng đắn không thiên vị bên nào",
  "an toàn|không có nguy hiểm rủi ro",
  "an ninh|sự ổn định trật tự xã hội",
  "dũng cảm|có dũng khí dám đối mặt nguy hiểm",
  "kiên cường|vững vàng không khuất phục gian khó",
  "kiên trì|bền bỉ theo đuổi đến cùng",
  "kiên nhẫn|nhẫn nại không nóng vội",
  "đoàn kết|kết thành khối thống nhất chung sức",
  "kết đoàn|gắn kết lại thành một khối vững chắc",
  "kết quả|thành tựu đạt được sau quá trình",
  "cam kết|hứa hẹn thực hiện chắc chắn",
  "thương yêu|tình cảm gắn bó chăm sóc tha thiết",
  "yêu thương|dành tình cảm nồng ấm cho người vật",
  "thương mại|hoạt động mua bán trao đổi hàng hóa",
  "quê hương|nơi chôn nhau cắt rốn sinh ra lớn lên",
  "hiếu thảo|kính trọng chăm sóc phụng dưỡng cha mẹ",
  "trung thực|ngay thẳng thật thà không gian dối",
  "uy tín|sự tin cậy kính trọng của mọi người",
  "tự tin|tin tưởng vào khả năng bản thân",
  "tự hào|hãnh diện về điều tốt đẹp",
  "tự lập|tự lo liệu công việc không ỷ lại",
  "tự do|không bị ràng buộc giam cầm",
  "lao động|làm việc tạo ra của cải vật chất",
  "chăm chỉ|cần cù siêng năng làm việc",
  "cần cù|chăm chỉ chịu khó một cách bền bỉ",
  "siêng năng|thường xuyên làm việc không lười biếng",
  "nỗ lực|cố gắng hết sức mình vượt khó",
  "thành công|đạt được kết quả mục đích như dự định",
  "công nghệ|phương pháp kỹ thuật sản xuất hiện đại",
  "cống hiến|tự nguyện đóng góp sức lực tài năng",
  "thiên nhiên|giới tự nhiên cây cối sông núi",
  "môi trường|không gian sống của con người sinh vật",
  "khí hậu|thời tiết đặc trưng của một vùng",
  "bảo vệ|giữ gìn chống lại sự tổn hại",
  "bảo tồn|giữ gìn nguyên vẹn di sản tự nhiên",
  "phát triển|biến đổi theo hướng tiến bộ lớn mạnh",
  "văn minh|trình độ phát triển cao vật chất tinh thần",
  "văn hóa|giá trị vật chất tinh thần xã hội",
  "lịch sử|quá trình phát triển qua các thời kỳ",
  "truyền thống|thói quen đạo lý tốt đẹp lưu truyền",
  "tương lai|thời gian sắp tới phía trước",
  "hiện đại|thuộc về thời đại ngày nay tiên tiến",
  "xán lạn|rực rỡ tươi sáng đầy triển vọng",
  "sáp nhập|nhập hai hay nhiều đơn vị làm một",
  "chẩn đoán|xác định bệnh dựa trên triệu chứng",
  "xoay xở|tìm mọi cách giải quyết khó khăn",
  "trau chuốt|sửa sang gọt giũa tỉ mỉ cho đẹp",
  "dành dụm|tích góp tiết kiệm từng chút một",
  "giành giật|tranh lấy về phần mình",
  "bàng hoàng|sững sờ choáng váng trước tin bất ngờ",
  "súc tích|ngắn gọn mà hàm chứa nhiều ý sâu sắc",
  "xuất sắc|đạt mức giỏi vượt trội hẳn lên",
  "bổ sung|thêm vào cho đầy đủ hơn",
  "chính xác|đúng đắn hoàn toàn không sai lệch",
  "lãng mạn|giàu chất thơ bay bổng tình cảm",
  "khắt khe|đòi hỏi nghiêm ngặt quá mức",
  "buồn tênh|buồn nhẹ nhàng mà thấm thía trống trải",
  "lung linh|ánh sáng phản chiếu lấp lánh huyền ảo",
  "rực rỡ|sáng chói tươi đẹp nổi bật",
  "long lanh|trong suốt ánh lên vẻ tinh khiết",
  "mênh mông|rộng lớn như không có bến bờ",
  "bao la|rộng lớn vô cùng tận",
  "nhỏ nhắn|nhỏ và trông xinh xắn cân đối",
  "mạnh mẽ|có sức mạnh và sự quyết đoán",
  "vững vàng|chắc chắn không dễ bị lay chuyển",
  "vững chãi|chắc chắn kiên cố trước sóng gió",
  "dịu dàng|êm ái nhẹ nhàng gây thiện cảm",
  "trong sáng|thuần khiết không vẩn đục",
  "nghề nghiệp|công việc chuyên môn gắn bó sinh sống",
  "gồ ghề|lồi lõm mấp mô không bằng phẳng",
  "kỷ niệm|dấu ấn đáng nhớ lưu giữ trong ký ức",
  "sạch sẽ|không có bụi bẩn gọn gàng tinh tươm",
  "chững chạc|đàng hoàng chín chắn trong cử chỉ"
];

var DICT_PACK_1 = "nam cực|bắc cực|nam cao|lẽo đẽo|lùng bắt|sao lưu|lưu thông|lưu trữ|lưu hành|lưu niệm|lưu luyến|lưu giữ|hạnh phúc|hạnh kiểm|hạnh nhân|đức hạnh|bất hạnh|vinh hạnh|hân hạnh|phúc hậu|phúc đức|phúc lợi|tâm huyết|tâm đắc|tâm sự|tâm lý|tâm hồn|tâm linh|thiện tâm|lương tâm|tận tâm|quyết tâm|đồng tâm|yên tâm|quan tâm|trung tâm|nhân ái|nhân hậu|nhân từ|nhân đạo|nhân cách|nhân phẩm|nhân tài|nhân dân|nhân loại|nhân viên|nhân chứng|nhân vật|công nhân|nông dân|bệnh nhân|vĩ nhân|ân nhân|học tập|học hành|học hỏi|học sinh|học giả|học bổng|đại học|tiểu học|trung học|tự học|du học|khoa học|văn học|toán học|trí tuệ|trí thức|trí nhớ|thông minh|sáng tạo|tài năng|thiên tài|trạng nguyên|bảng nhãn|thám hoa|quốc gia|quốc tế|quốc kỳ|quốc ca|quốc hội|quốc phòng|tổ quốc|gia đình|gia phả|bình yên|bình an|bình tĩnh|bình đẳng|bình minh|hoàng hôn|hòa bình|công bằng|an toàn|an ninh|dũng cảm|kiên cường|kiên trì|kiên nhẫn|đoàn kết|kết đoàn|kết quả|cam kết|thương yêu|yêu thương|thương mại|quê hương|hiếu thảo|trung thực|uy tín|tự tin|tự hào|tự lập|tự do|lao động|chăm chỉ|cần cù|siêng năng|nỗ lực|thành công|công nghệ|cống hiến|thiên nhiên|môi trường|khí hậu|bảo vệ|bảo tồn|phát triển|văn minh|văn hóa|lịch sử|truyền thống|tương lai|hiện đại|xán lạn|sáp nhập|chẩn đoán|xoay xở|trau chuốt|dành dụm|giành giật|bàng hoàng|súc tích|xuất sắc|bổ sung|chính xác|lãng mạn|khắt khe|buồn tênh|lung linh|rực rỡ|long lanh|mênh mông|bao la|nhỏ nhắn|mạnh mẽ|vững vàng|vững chãi|dịu dàng|trong sáng|nghề nghiệp|gồ ghề|kỷ niệm|sạch sẽ|chững chạc|tếu táo|tỉnh táo|táo bạo|táo tợn|tần tảo|tất tả|tơi tả|tơi bời|tủm tỉm|tủn mủn|tùn mùn|tưng bừng|tưng tửng|tửng tưng|tấp nập|tấp tểnh|tập tễnh|tập tành|tập tọng|tần ngần|tẩn mẩn|tẩn ngẩn|tất bật|tất tật|tầm ngầm|tầm phào|tềnh toàng|tênh hênh|thấp thoáng|thấp thỏm|thập thò|thẫn thờ|thẩn thơ|thơ thẩn|thờ thẫn|thổn thức|thồn thột|thông thống|nhấp nhô|nhấp nháy|nhấp nhỏm|nhập nhằng|nhập nhoạng|nhập nhèm|nhẫn nại|nhẫn nhịn|nhẫn nhục|nhẩn nha|nhởn nhơ|nhộn nhịp|nhốn nháo|nhốn nhăng|ngập ngừng|ngấp nghé|ngất ngưởng|ngất ngây|ngật ngưỡng|ngơ ngác|ngơ ngẩn|ngỡ ngàng|ngờ nghệch|ngớ ngẩn|ngượng ngùng|ngượng nghịu|ngoằn ngoèo|nguệch ngoạc|khập khiễng|khấp khởi|khắc khoải|khẳng khiu|khăng khăng|khăng khít|khệ nệ|khệnh khạng|khờ khạo|khúm núm|khúc khích|khuỳnh khoàng|chập chững|chập chờn|chấp chới|chật vật|chần chừ|chậm chạp|chăm chút|chắc chắn|chặt chẽ|chênh vênh|chênh lệch|chệch choạc|chùng chình|bâng khuâng|bập bùng|bấp bênh|bận bịu|băn khoăn|bẳn gắt|bần thần|bần cùng|bối rối|bồn chồn|bồi hồi|bỡ ngỡ|bơ vơ|bơ phờ|bờm xờm|dập dìu|dập dềnh|dập dờn|dè dặt|dễ dàng|dõng dạc|dồn dập|dư dả|dữ dội|dữ dằn|duyên dáng|dềnh dàng|dở dang|dặt dẹo|đăm đăm|đăm chiêu|đằm thắm|đắn đo|đằng đẵng|đẫm lệ|đậm đà|đầy đặn|đầy ắp|đĩnh đạc|điềm đạm|điềm tĩnh|đàng hoàng|đồ sộ|đông đúc|gập ghềnh|gọn gàng|gắt gỏng|gắt gao|gượng gạo|gần gũi|gấp gáp|gật gù|ghê gớm|giản dị|giận dữ|giỏi giang|giòn giã|giục giã|hấp tấp|hấp dẫn|hậm hực|hẫng hụt|hăng hái|hẳn hoi|hắt hiu|héo hon|héo hắt|hiền hòa|hiền hậu|hiền lành|hoang mang|hoảng hốt|hớn hở|hồi hộp|hờ hững|lấp lánh|lấp lửng|lấp ló|lập lòe|lập cập|lật đật|lầm lì|lầm lũi|lẩm bẩm|lẩn thẩn|lặng lẽ|lạnh lùng|lạnh lẽo|lỏng lẻo|lóng ngóng|lúng túng|lững thững|lững lờ|mấp mô|mập mờ|mập mạp|mặn mà|mát mẻ|may mắn|mềm mại|mệt mỏi|mênh mang|miên man|mỉm cười|mộc mạc|mơ màng|mơ mộng|mờ mịt|muộn màng|náo nức|náo nhiệt|năn nỉ|nặng nề|nặng nhọc|ngăn nắp|ngắn ngủi|ngọt ngào|nhẹ nhàng|nhỏ nhẹ|nhanh nhẹn|nhịp nhàng|nhút nhát|nồng nàn|nức nở|óng ánh|óng ả|ồn ào|ổn định|phấp phỏng|phấp phới|phập phồng|phấn khởi|phờ phạc|phơi phới|quanh quẩn|quấn quýt|quạnh quẽ|quây quần|rạng rỡ|rạo rực|rầm rộ|rập rình|rộn ràng|rụt rè|sẵn sàng|sắc sảo|sặc sỡ|sầm uất|sâu sắc|sốt sắng|sững sờ|suôn sẻ|tha thiết|thật thà|thênh thang|thì thầm|thong thả|thơm tho|thướt tha|tỉ mỉ|tĩnh lặng|tươi tắn|ung dung|uyển chuyển|vắng vẻ|vất vả|vội vàng|vội vã|vồ vập";
var DICT_PACK_2 = "vồn vã|vụng về|vuông vắn|xa xôi|xa xăm|xao xuyến|xinh xắn|xinh đẹp|xôn xao|xối xả|xúm xít|yên ả|yên bình|yên tĩnh|yểu điệu|hoa hồng|hoa sen|hoa mai|hoa đào|hoa cúc|hoa lan|hoa quả|hoa hậu|hoa mắt|hoa tay|hoa văn|hoa lệ|hoa mỹ|hoa tiêu|hoa viên|phấn hoa|nước hoa|pháo hoa|thăng hoa|tinh hoa|tài hoa|ấm áp|ấm cúng|ấm êm|ấm no|ẩn dật|ẩn chứa|ẩn hiện|ẩn nấp|ẩn náu|ấn tượng|ấp ủ|ấu thơ|ác độc|ác cảm|ác liệt|ác mộng|ái mộ|ái ngại|am hiểu|ám ảnh|an bài|an cư|an dưỡng|an ủi|an lành|an nhàn|an phận|anh dũng|anh em|anh hùng|anh minh|anh tài|ánh nắng|ánh sáng|ánh trăng|ảo ảnh|ảo giác|ảo tưởng|áp dụng|áp đặt|áp lực|ăn học|ăn mặc|ăn năn|ăn nói|ăn ở|ăn uống|âm hưởng|âm mưu|âm nhạc|âm thầm|âm thanh|bạc bẽo|bách khoa|bài bản|bài học|bài toán|bài văn|bàn bạc|bánh dày|bảo an|bất an|bất tiện|bệnh tật|biển khơi|biểu tượng|bồi thường|bồng bềnh|bưu điện|cải cách|cảm thông|cảnh quan|cáo chung|cắn rứt|cấu kết|chạng vạng|chặn đứng|chất lỏng|chế ngự|chỉ tiêu|chiến thắng|chính thống|chơi thân|chung thủy|chúc thọ|chuyển tiếp|con số|công ích|công ty|cội nguồn|cơ trưởng|cử nhân|cười đùa|dạn dĩ|dạy dỗ|dễ thương|diễn đàn|dời đổi|dưỡng chất|đa đoan|đại lục|đàn anh|đánh dấu|đạo luật|đăng ký|đậm nét|đầu tiên|đề bạt|êm thấm|kế cận|kết nối|khen thưởng|khoan nhượng|khổng lồ|khuyên can|kịch tính|kiều diễm|kinh điển|kính trọng|kỷ nguyên|lạ mặt|lãnh đạm|lăm le|lấn át|lênh láng|liên kết|linh tinh|lòng thương|lơ lửng|lớp học|luận giải|lường gạt|lưu loát|mã hóa|man dại|mát dịu|mặc cả|mất giá|mây mưa|miễn dịch|mô phạm|mở mang|mục tiêu|mưu trí|nan y|năng lực|nền tảng|nghiêng mình|nghỉ ngơi|ngờ vực|nguồn cội|nguyên tắc|ngữ cảnh|ngưỡng cửa|nhà máy|nhạc trưởng|nhẵn nhụi|nhập viện|nhỏ tuổi|nhung lụa|oai phong|ốm yếu|ở ẩn|phái đoàn|phản động|pháp quyền|phẳng phiu|phân phát|phấn son|phiên tòa|phía tây|phong trào|phóng đại|phơi nắng|phụ lục|phục kích|phương trình|quá mức|quan điểm|quang vinh|quân cảnh|quân phiệt|quẫn trí|quê kệch|quốc sắc|quy kết|quý hóa|quyền quý|rà soát|rảnh tay|răn dạy|réo rắt|rong ruổi|rốt cuộc|rúc rích|ruột non|rượu cần|sai sót|sang sông|sánh vai|sát thủ|săn lùng|sắp tới|sâu độc|si mê|sinh động|sinh tố|sóng gió|sơ sinh|sơn cước|suy luận|súng ống|sửa soạn|ta thán|tác oai|tài nguyên|tái xuất|tạm giam|tàn cuộc|tán đồng|tạo hóa|tay chơi|tặng phẩm|tân gia|tận tụy|tấc đất|tệ nạn|thái độ|tham chiếu|thanh bình|thanh thản|thành nhân|thánh hiền|tháp canh|thắng lợi|thâm sâu|thấm mệt|thân thuộc|thần tiên|thất kinh|thấu cảm|thê lương|thế tục|thể xác|thiên ân|thiên niên|thiện ác|thiệt hại|thính giác|thị vệ|thoái vị|thô sơ|thôn tính|thông tấn|thờ tự|thời khắc|thợ cả|thu lượm|thù lao|thủ tiêu|thua kém|thuận lòng|thuế khóa|thư phòng|thừa kế|thực học|thương cảng|thương vụ|thượng cấp|thượng viện|tinh nhạy|tình huống|tỉnh lẻ|tịnh độ|toàn bài|toàn trường|tối mịt|tôn quý|tổng đốc|tốt giống|tới lui|tương khắc|tướng số|tu thân|tuân chỉ|tuổi già|tùy thân|tuyết trắng|tự ái|tự mãn|tự tôn|tư nhân|từ ngữ|tử số|uổng công|uy nghiêm|ứng dụng|ước vọng|vào đời|vang bóng|văn công|văn võ|vận động|vật cản|vẫy gọi|về sau|vỉa hè|võ bị|vòm trời|vô bổ|vô kể|vô song|vỗ ngực|vơi đầy|vụ án|vun đắp|vượt cấp|vương triều|vừa ý|xa quê|xác đáng|xăm xoi|xấu xí|xe tang|xét xử|xì xào|xơ cứng|xô đẩy|xung kích|xuống tay|xuất hành|xuất xứ|xứng tên|xử tử|yên nghỉ|yêu người|y nguyên|ỷ lại|lắc lẻo|lễ mễ|lồ lộ|lửng thửng|biên thùy|chìm ngập|cốt nhục|dư địa|đặn dò|khiết tịnh|lâu la|lợt lạt|man di|một thời|nghiệp chướng|nhà vệ|những ai|phà hơi|phát tiết|phiêu diêu|phú hào|quàng xiên|quốc quân|rang muối|còi cọc|sài gòn|siêu trường|suy dinh|tài phán|tang bồng|tâm điểm|tập hậu|thảm thực|thành tín|thăng đường|thần vị|theo đòi|thiên sản|thổ hào|thông thiên|thù trong|thứ nữ|thượng du|tình phụ|tổng phổ|tưởng rằng|từ huấn|vạnh vọ|vỏ trứng|vông nem|xằm xặp|xút ăn";

var SYLLABLE_CLUES = {
  "cực": "lạnh giá băng tuyết điểm bắc nam trái đất giới hạn tối đa",
  "bắc": "phương hướng lạnh băng tuyết cực",
  "nam": "phương hướng cực đất nước",
  "đông": "mặt trời mọc mùa lạnh",
  "tây": "mặt trời lặn phương hướng",
  "hàn": "lạnh giá rét buốt gắn",
  "nhiệt": "nóng ấm lửa độ đới",
  "hải": "biển đảo nước mặn tàu thuyền",
  "sơn": "núi đồi rừng cao",
  "thủy": "nước sông biển chất lỏng",
  "hỏa": "lửa cháy nóng tàu",
  "phong": "gió bão cảnh tục",
  "vân": "mây trời đường nét",
  "vũ": "mưa gió múa bầu trời không gian",
  "địa": "đất đai mặt đất trái đất vùng",
  "thiên": "trời bầu trời tự nhiên vũ trụ",
  "nhật": "mặt trời ngày ban ngày",
  "nguyệt": "mặt trăng đêm trăng",
  "tinh": "ngôi sao bầu trời sáng чисто",
  "nhân": "người con người lòng thương",
  "tâm": "lòng trái tim suy nghĩ tình cảm",
  "trí": "óc não suy nghĩ hiểu biết khôn",
  "đức": "phẩm chất tốt đẹp đạo lý",
  "tài": "giỏi năng lực tiền của",
  "học": "trường lớp kiến thức đọc sách thầy trò",
  "văn": "chữ viết sách thơ nghệ thuật đẹp",
  "võ": "chiến đấu sức mạnh拳 quân sự",
  "quốc": "đất nước nhà nước dân tộc",
  "gia": "nhà đình dòng họ",
  "dân": "người dân quần chúng",
  "bình": "yên ổn ngang bằng êm ả",
  "an": "yên lành không nguy hiểm",
  "hòa": "êm ấm không chiến tranh hợp lại",
  "phúc": "may mắn vui sướng tốt lành",
  "lộc": "may mắn tiền tài chồi non",
  "thọ": "sống lâu tuổi già",
  "dũng": "gan dạ mạnh mẽ không sợ",
  "kiên": "vững vàng bền bỉ không bỏ cuộc",
  "cường": "mạnh mẽ khỏe lớn",
  "đoàn": "nhóm tập thể hợp lại",
  "kết": "nối lại gắn bó thành quả",
  "thương": "yêu quý đau xót buôn bán",
  "ái": "yêu thương tình cảm",
  "hiếu": "cha mẹ kính trọng ham thích",
  "trung": "thật thà ngay thẳng ở giữa",
  "tín": "tin tưởng giữ lời hứa",
  "nghĩa": "lẽ phải tình cảm gắn bó",
  "lễ": "nghi thức kính trọng phép tắc",
  "lao": "làm việc vất vả sức lực",
  "động": "di chuyển hoạt động không đứng yên",
  "tĩnh": "đứng yên lặng lẽ không ồn",
  "thành": "xong đạt được bức tường đô thị",
  "công": "việc làm sức lực chung không tư",
  "phát": "mở ra lớn lên đưa ra",
  "triển": "mở rộng tiến lên",
  "bảo": "giữ gìn che chở quý giá",
  "vệ": "giữ gìn che chở bảo vệ",
  "lưu": "giữ lại chảy đi truyền lại",
  "thông": "suốt qua lại hiểu biết",
  "trữ": "cất giữ tích góp",
  "sao": "chép lại ngôi sao trên trời",
  "lùng": "tìm kiếm ráo riết khắp nơi",
  "bắt": "giữ lấy nắm lấy không cho thoát",
  "lẽo": "đi theo sau bám theo",
  "đẽo": "gọt gỗ đi theo sát"
};

var WRONG_WORDS_MAP = {
  "lung băt": "lùng bắt", "lùng bặc": "lùng bắt", "lung bắt": "lùng bắt", "dùng bắt": "lùng bắt", "lùng băt": "lùng bắt",
  "sán lạn": "xán lạn", "xáng lạng": "xán lạn", "sáng lạng": "xán lạn",
  "sát nhập": "sáp nhập", "xáp nhập": "sáp nhập", "xát nhập": "sáp nhập",
  "chuẩn đoán": "chẩn đoán", "trẩn đoán": "chẩn đoán", "chuẩn đoáng": "chẩn đoán",
  "xoay sở": "xoay xở", "soay sở": "xoay xở", "soay xở": "xoay xở",
  "chau chuốt": "trau chuốt", "trau truốt": "trau chuốt", "chau truốt": "trau chuốt",
  "giành dụm": "dành dụm", "rành dụm": "dành dụm", "dành giụm": "dành dụm",
  "bàn hoàng": "bàng hoàng", "bàng hoàn": "bàng hoàng", "bàn hoàn": "bàng hoàng",
  "suất sắc": "xuất sắc", "xuất xắc": "xuất sắc", "suất xắc": "xuất sắc",
  "bổ xung": "bổ sung", "bỗ sung": "bổ sung", "bỗ xung": "bổ sung",
  "lãng mạng": "lãng mạn", "lảng mạn": "lãng mạn", "lảng mạng": "lãng mạn",
  "khắc khe": "khắt khe", "khắt ke": "khắt khe", "khắc ke": "khắt khe",
  "buồn thênh": "buồn tênh", "buồn tên": "buồn tênh",
  "chính sác": "chính xác", "trính xác": "chính xác", "trính sác": "chính xác",
  "ghồ ghề": "gồ ghề", "gồ gề": "gồ ghề", "ghồ gề": "gồ ghề",
  "ngề nghiệp": "nghề nghiệp", "nghề ngiệp": "nghề nghiệp", "ngề ngiệp": "nghề nghiệp",
  "xạch sẽ": "sạch sẽ", "sạch xẽ": "sạch sẽ", "sạch sẻ": "sạch sẽ",
  "vững chải": "vững chãi", "vửng chãi": "vững chãi", "vững trải": "vững chãi",
  "xúc tích": "súc tích", "súcích": "súc tích", "xúc tít": "súc tích",
  "cỷ niệm": "kỷ niệm", "qỷ niệm": "kỷ niệm", "kỉ ngiệm": "kỷ niệm",
  "dành giật": "giành giật", "rành giật": "giành giật", "giành dật": "giành giật",
  "chửng chạc": "chững chạc", "trững trạc": "chững chạc", "chững trạc": "chững chạc"
};

var UI_IGNORE_MAP = {
  "vua tiếng việt": 1, "đấu rank": 1, "rời phòng": 1, "vá từ": 1, "ghép chữ": 1,
  "cảnh sát chính tả": 1, "cảnh sát": 1, "chính tả": 1, "nối từ": 1,
  "chọn từ đúng chính tả": 1, "chọn từ sai chính tả": 1, "chọn từ": 1, "đúng": 1, "sai": 1,
  "nhập từ đầy đủ...": 1, "nhập từ đầy đủ": 1, "gõ từ ghép được...": 1, "gõ từ ghép được": 1,
  "điểm": 1, "câu hỏi": 1, "trả lời": 1, "đáp án": 1, "thời gian": 1, "bỏ qua": 1,
  "quay lại": 1, "cộng điểm": 1, "copy link": 1, "sẵn sàng": 1, "phòng chờ": 1,
  "xác nhận": 1, "hủy bỏ": 1, "gửi": 1, "gửi đáp án": 1, "gửi tin nhắn": 1,
  "tiếp tục": 1, "tiếng việt": 1, "noitu.fun": 1, "nối từ online": 1, "chơi ngay": 1
};

var STOPWORDS_MAP = {
  "danh": 1, "động": 1, "tính": 1, "từ": 1, "của": 1, "trong": 1, "ngoài": 1,
  "trên": 1, "dưới": 1, "người": 1, "con": 1, "cái": 1, "việc": 1, "làm": 1,
  "cho": 1, "với": 1, "những": 1, "các": 1, "một": 1, "hai": 1, "này": 1,
  "kia": 1, "được": 1, "không": 1, "rất": 1, "quá": 1, "lắm": 1, "nhiều": 1,
  "cùng": 1, "nhau": 1, "theo": 1, "bởi": 1, "hoặc": 1, "như": 1, "khi": 1
};

function boDau(str) {
  if (!str) return "";
  var s = String(str);
  try {
    s = String(java.text.Normalizer.normalize(s, java.text.Normalizer.Form.NFD));
  } catch (e) {
    if (s.normalize) s = s.normalize("NFD");
  }
  return s.replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .replace(/Đ/g, "D");
}

function sapXepKyTu(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-zA-ZàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]/g, "")
    .split("")
    .sort()
    .join("");
}

// ---------------- 2. KHỞI TẠO CHỈ MỤC 8.152 TỪ OFFLINE + 74K TỪ ONLINE ----------------
var DICT = [];
var WORD_MAP = {};
var CORE_WORD_MAP = {}; // Đánh dấu các từ thuộc bộ 8.152 từ thông dụng để ưu tiên trong Nối từ
var SINGLE_SYL_MAP = {};
var SYL_FREQ_MAP = {};
var FIRST_SYL_MAP = {};
var FIRST_SYL_NOTONE_MAP = {};
var SECOND_SYL_MAP = {};
var ANAGRAM_TONE_MAP = {};
var ANAGRAM_NOTONE_MAP = {};
var LEN_BUCKET = {};

function addWordToIndex(w, meaningStr, isCore) {
  var clean = String(w || "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!clean) return;
  if (WORD_MAP[clean]) {
    if (meaningStr && !WORD_MAP[clean].meaning) {
      WORD_MAP[clean].meaning = String(meaningStr).toLowerCase();
    }
    if (isCore) CORE_WORD_MAP[clean] = 1;
    return;
  }
  var syls = clean.split(" ");
  if (syls.length !== 2) return;

  SYL_FREQ_MAP[syls[0]] = (SYL_FREQ_MAP[syls[0]] || 0) + (isCore ? 5 : 1);
  SYL_FREQ_MAP[syls[1]] = (SYL_FREQ_MAP[syls[1]] || 0) + (isCore ? 5 : 1);
  if (isCore) {
    CORE_WORD_MAP[clean] = 1;
    SINGLE_SYL_MAP[syls[0]] = 1;
    SINGLE_SYL_MAP[syls[1]] = 1;
  }

  var p1NoTone = boDau(syls[0]);
  var p2NoTone = boDau(syls[1]);
  var noTone = p1NoTone + " " + p2NoTone;
  var compact = syls[0] + syls[1];
  var compactNoTone = p1NoTone + p2NoTone;
  var sTone = sapXepKyTu(clean);
  var sNoTone = sapXepKyTu(noTone);

  var entry = {
    word: clean,
    meaning: String(meaningStr || "").toLowerCase(),
    p1: syls[0],
    p2: syls[1],
    p1NoTone: p1NoTone,
    p2NoTone: p2NoTone,
    noTone: noTone,
    compact: compact,
    compactNoTone: compactNoTone,
    sortedTone: sTone,
    sortedNoTone: sNoTone,
    len1: syls[0].length,
    len2: syls[1].length,
    totalLen: compact.length,
    isCore: isCore ? 1 : 0
  };

  DICT.push(entry);
  WORD_MAP[clean] = entry;

  if (!FIRST_SYL_MAP[syls[0]]) FIRST_SYL_MAP[syls[0]] = [];
  FIRST_SYL_MAP[syls[0]].push(entry);

  if (!FIRST_SYL_NOTONE_MAP[p1NoTone]) FIRST_SYL_NOTONE_MAP[p1NoTone] = [];
  FIRST_SYL_NOTONE_MAP[p1NoTone].push(entry);

  if (!SECOND_SYL_MAP[syls[1]]) SECOND_SYL_MAP[syls[1]] = [];
  SECOND_SYL_MAP[syls[1]].push(entry);

  if (!ANAGRAM_TONE_MAP[sTone]) ANAGRAM_TONE_MAP[sTone] = [];
  ANAGRAM_TONE_MAP[sTone].push(entry);

  if (!ANAGRAM_NOTONE_MAP[sNoTone]) ANAGRAM_NOTONE_MAP[sNoTone] = [];
  ANAGRAM_NOTONE_MAP[sNoTone].push(entry);

  var lenKey = entry.len1 + ":" + entry.len2;
  if (!LEN_BUCKET[lenKey]) LEN_BUCKET[lenKey] = [];
  LEN_BUCKET[lenKey].push(entry);
  var totalKey = "T:" + entry.totalLen;
  if (!LEN_BUCKET[totalKey]) LEN_BUCKET[totalKey] = [];
  LEN_BUCKET[totalKey].push(entry);
}

// Nạp 166 từ có định nghĩa chi tiết trước tiên
for (var i = 0; i < CURATED_VTV.length; i++) {
  var row = CURATED_VTV[i].split("|");
  addWordToIndex(row[0], row[1] || "", true);
}

// Nạp 8.152 từ ghép & từ láy thông dụng (4 gói)
var ALL_PACKS = [DICT_PACK_1, DICT_PACK_2];
for (var pIdx = 0; pIdx < ALL_PACKS.length; pIdx++) {
  var wList = ALL_PACKS[pIdx].split("|");
  for (var wIdx = 0; wIdx < wList.length; wIdx++) {
    addWordToIndex(wList[wIdx], "", true);
  }
}

// Tải ngầm Viet74K. Từ lõi (isCore) vẫn được ưu tiên khi nối từ.
var dictBusy = false;
function capNhatSoTu() {
  if (typeof floatWin === "undefined" || !floatWin || !floatWin.txtCount) return;
  ui.run(function() {
    try { floatWin.txtCount.setText(DICT.length + " từ"); } catch (e) {}
  });
}
threads.start(function() {
  try {
    var cachePath = "/sdcard/Download/vtv_74k_2tu.txt";
    if (files.exists(cachePath)) {
      var lines = files.read(cachePath).split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) addWordToIndex(lines[i], "", false);
    } else {
      var urls = [
        "https://raw.githubusercontent.com/duyet/vietnamese-wordlist/master/Viet74K.txt",
        "https://raw.githubusercontent.com/undertheseanlp/underthesea/main/underthesea/corpus/data/Viet74K.txt"
      ];
      for (var u = 0; u < urls.length; u++) {
        try {
          var r = null;
          try { r = http.get(urls[u], { timeout: 20000 }); } catch (eHttp) { r = http.get(urls[u]); }
          if (r && r.statusCode === 200) {
            var rawLines = r.body.string().split(/\r?\n/);
            var saved = [];
            for (var k = 0; k < rawLines.length; k++) {
              var w = rawLines[k].trim().toLowerCase();
              if (w.split(/\s+/).length === 2 && w.indexOf("-") === -1) {
                addWordToIndex(w, "", false);
                saved.push(w);
              }
            }
            try { files.write(cachePath, saved.join("\n")); } catch (eSave) {}
            break;
          }
        } catch (e2) {}
      }
    }
  } catch (e) {
    lastError = "Từ điển: " + e;
  } finally {
    dictBusy = false;
    capNhatSoTu();
  }
});

// ---------------- 3. GIAO DIỆN BẢNG NỔI V1.1 (GỌN NHẸ, ĐẶT SÁT MÉP TRÊN) ----------------
var floatWin = floaty.window(
  <frame bg="#eb0f172a" cornerRadius="14" padding="8">
    <vertical>
      <horizontal gravity="center_vertical">
        <text id="dragHandle" text="⚡ Vua Tiếng Việt V1.1" textColor="#34d399" textSize="11sp" textStyle="bold" />
        <text id="btnModeToggle" text=" [Tự điền: BẬT] " textColor="#38bdf8" textSize="10sp" textStyle="bold" marginLeft="4" />
        <text id="btnAutoSendToggle" text=" [Tự gửi: TẮT] " textColor="#fbbf24" textSize="10sp" textStyle="bold" marginLeft="4" />
        <text id="btnCloseWin" text=" ✕ " textColor="#f87171" textSize="12sp" textStyle="bold" marginLeft="6" />
      </horizontal>
      <horizontal marginTop="1">
        <text id="btnOcrToggle" text="OCR: AUTO" textColor="#c4b5fd" textSize="10sp" textStyle="bold" />
        <text id="btnCapture" text="Xin quyền…" textColor="#a5f3fc" textSize="10sp" textStyle="bold" marginLeft="8" />
        <text id="txtCount" text="…" textColor="#94a3b8" textSize="10sp" marginLeft="8" />
      </horizontal>

      <text id="txtDetected" text="Đang quét màn hình noitu.fun..." textColor="#94a3b8" textSize="10sp" marginTop="2" maxLines="1" ellipsize="end" />
      <text id="txtStatus" text="Đang nạp từ điển lõi. Chạm từ bên dưới để điền/bấm." textColor="#fde047" textSize="10sp" marginTop="1" maxLines="1" ellipsize="end" />

      <horizontal marginTop="3">
        <text id="btnCand0" text="—" bg="#059669" textColor="#ffffff" textSize="11sp" textStyle="bold" padding="7 4" marginRight="4" />
        <text id="btnCand1" text="" bg="#1e293b" textColor="#e2e8f0" textSize="11sp" textStyle="bold" padding="7 4" marginRight="4" />
        <text id="btnCand2" text="" bg="#1e293b" textColor="#e2e8f0" textSize="11sp" textStyle="bold" padding="7 4" />
      </horizontal>
    </vertical>
  </frame>
);

floatWin.setPosition(20, 45);

var autoFillEnabled = true;
var autoSendEnabled = false;
var ocrMode = "auto"; // auto | on | off
var screenCaptureOn = false;
var screenCaptureTried = false;
var captureRequestBusy = false;
var captureState = "";
var captureError = "";
var nextOcrAt = 0;
var lastOcrAt = 0;
var ocrBusy = false;
var ocrPending = null;
var lastError = "";
var currentCandidates = [];
var isWorkerBusy = false;
// Mỗi đề chỉ tự thao tác một lần; nút gợi ý vẫn cho phép chọn lại bằng tay.
var roundState = { key: "", seenAt: 0, observations: 0, observationId: "", attempted: false };
var screenEpoch = 0;
var pauseReason = "";
var latestResult = null;
var ocrLatest = null;
var OCR_MAX_AGE_MS = 1600;
var lastAttemptAt = 0;
var lastAttemptKey = "";
var lastRender = "";
var SCAN_MS = 120;

floatWin.txtCount.setText(DICT.length + " từ");

var dX = 0, dY = 0, wX = 0, wY = 0;
floatWin.dragHandle.setOnTouchListener(function(view, event) {
  switch (event.getAction()) {
    case event.ACTION_DOWN:
      dX = event.getRawX(); dY = event.getRawY();
      wX = floatWin.getX(); wY = floatWin.getY();
      return true;
    case event.ACTION_MOVE:
      floatWin.setPosition(wX + (event.getRawX() - dX), wY + (event.getRawY() - dY));
      return true;
  }
  return true;
});

floatWin.btnModeToggle.click(function() {
  autoFillEnabled = !autoFillEnabled;
  ui.run(function() {
    floatWin.btnModeToggle.setText(autoFillEnabled ? " [Tự điền: BẬT] " : " [Tự điền: TẮT] ");
  });
});

floatWin.btnAutoSendToggle.click(function() {
  autoSendEnabled = !autoSendEnabled;
  ui.run(function() {
    floatWin.btnAutoSendToggle.setText(autoSendEnabled ? " [Tự gửi: BẬT] " : " [Tự gửi: TẮT] ");
  });
});

floatWin.btnCloseWin.click(function() {
  floatWin.close();
  exit();
});

floatWin.btnOcrToggle.click(function() {
  if (ocrMode === "auto") ocrMode = "on";
  else if (ocrMode === "on") ocrMode = "off";
  else ocrMode = "auto";
  huyAnhCu();
  if (ocrMode === "off") hienQuyen("Đã dừng đọc ảnh");
  else xinQuyenNen(true);
  ui.run(function() {
    floatWin.btnOcrToggle.setText(ocrMode === "auto" ? "OCR: AUTO" : (ocrMode === "on" ? "OCR: BẬT" : "OCR: TẮT"));
  });
});

floatWin.btnCapture.click(function() {
  if (captureRequestBusy) return;
  if (ocrMode === "off") {
    ocrMode = "auto";
    floatWin.btnOcrToggle.setText("OCR: AUTO");
  }
  huyAnhCu();
  xinQuyenNen(true);
});

function huyAnhCu() {
  screenEpoch++;
  ocrPending = null;
  ocrLatest = null;
  nextOcrAt = 0;
  lastOcrAt = 0;
  if (latestResult && latestResult.source === "ocr") xoaGoiY("Đang cập nhật OCR", false);
}

// ---------------- 4. TÌM ĐÚNG Ô NHẬP LIỆU CỦA GAME & THỰC THI ĐIỀN / CHẠM ----------------
function chuanHoaUi(text) {
  return boDau(String(text || "").toLowerCase()).replace(/[^a-z0-9/]+/g, " ").trim();
}

function lyDoChanManHinh(items, editBoxInfo) {
  var lines = items.map(function(it) { return chuanHoaUi(it.text); });
  var all = lines.join(" ");
  if (/(?:ban |co )?(?:chac chan|chac|muon|xac nhan|yeu cau|dong y)(?: [a-z0-9]+){0,6} (?:roi|thoat)(?: khoi)? (?:phong|tran)|ban co (?:chac|muon).*roi khoi/.test(all)) {
    return "Đang có hộp thoại rời phòng";
  }
  if (/da san sang.*vui long doi|nguoi da san sang|cho chu phong|dang cho bat dau/.test(all)) {
    return "Đang ở phòng chờ";
  }
  if (/dang cho nhung nguoi khac|nguoi da xong|ban da tra loi dung/.test(all)) {
    return "Đã trả lời, chờ câu tiếp theo";
  }
  if ((lines.indexOf("dap an") !== -1 && (!editBoxInfo || /ban \d+ diem|len hang \d+/.test(all))) ||
      (!editBoxInfo && (lines.indexOf("chinh xac") !== -1 || /bang xep hang|ket thuc tran|ket qua tran/.test(all)))) {
    return "Đang hiển thị đáp án / kết quả";
  }
  return "";
}

function laNodeTrongWeb(node) {
  try {
    for (var cur = node, i = 0; cur && i < 32; i++, cur = cur.parent()) {
      if (String(cur.className() || "").toLowerCase().indexOf("webview") !== -1) return true;
    }
  } catch (e) {}
  return false;
}

function docHint(node) {
  try { if (node.hint) return String(node.hint() || ""); } catch (e) {}
  try { if (node.hintText) return String(node.hintText() || ""); } catch (e2) {}
  return "";
}

function dangNhap(node) {
  try { return !!node.focused(); } catch (e) { return false; }
}

function laBanPhim(node) {
  try { return /inputmethod|keyboard|gboard|unikey|laban.*key|swiftkey/i.test(String(node.packageName() || "")); }
  catch (e) { return false; }
}

function laOEditTextGame(node) {
  try {
    if (!node || laBanPhim(node)) return false;
    if (String(node.className()).indexOf("EditText") === -1 && !(node.editable && node.editable())) return false;
    if (node.enabled && !node.enabled()) return false;
    if (node.password && node.password()) return false;
    var b = node.bounds();
    var sh = device.height || 2400;
    if (b.top < Math.max(140, sh * 0.10) || b.bottom > sh || b.width() < 100 || b.height() <= 0) return false;
    var hint = chuanHoaUi(docHint(node) + " " + String(node.desc() || ""));
    var val = chuanHoaUi(node.text());
    var id = node.id ? String(node.id() || "") : "";
    if (/url_bar|omnibox|address|search|password|chat|message/i.test(id)) return false;
    if (/tin nhan|chat|tim kiem|dia chi|binh luan|mat khau|email/.test(hint)) return false;
    if (/^(https?|www) /.test(val)) return false;
    return true;
  } catch (e) { return false; }
}

function laNhanOGame(text) {
  return /nhap (tu|dap an|cau tra loi)|go (tu|dap an)|dien (tu|dap an)|^tra loi$/.test(chuanHoaUi(text));
}

function nhanCheDo(text) {
  var t = chuanHoaUi(text).replace(/^(cau\s*)?\d+\s*\/\s*\d+\s*/, "");
  if (/^(canh sat chinh ta|chinh ta)$|^chon tu (dung|sai)/.test(t)) return "CHINH_TA";
  if (/^ghep chu$|^go tu ghep duoc/.test(t)) return "GHEP_CHU";
  if (/^va tu$|^nhap tu\s*day du/.test(t)) return "VA_TU";
  if (/^noi tu$/.test(t)) return "NOI_TU";
  return "";
}

function trungTiengCuoi(items, top, seed) {
  if (!/^[a-z]{1,8}$/.test(boDau(seed))) return false;
  return items.some(function(it) {
    var w = it.text.trim().toLowerCase().replace(/\s+/g, " ");
    return it.cy > 140 && it.cy < top - 10 && !laNhanDieuHuong(w) &&
      /^[a-z]+ [a-z]+$/.test(boDau(w)) && khopTieng(w.split(" ")[1], seed);
  });
}

// Giữ nguyên dấu từ ô nhập khi ảnh OCR bị mất dấu.
function khopTieng(word, seed) {
  return word === seed || (word === boDau(word) && word === boDau(seed));
}

function laNhanDieuHuong(w) {
  return UI_IGNORE_MAP[w] || /^(quay lai|roi phong|cong diem|dap an|copy link|san sang|tiep tuc|xac nhan|gui tin nhan|phong cho|tro lai)$/.test(chuanHoaUi(w));
}

function chonOEditTextGame(edits, items, gamePage) {
  var hasBadge = items.some(function(it) { return !!nhanCheDo(it.text); });
  var best = null, bestScore = -1;
  for (var i = 0; i < edits.length; i++) {
    var n = edits[i];
    if (!laOEditTextGame(n)) continue;
    var b = n.bounds(), focused = dangNhap(n);
    var hint = docHint(n) || String(n.desc() || "");
    var val = String(n.text() || "").trim();
    // Không dùng ô chat hay thanh địa chỉ chỉ vì chúng đang có focus.
    if (/tin nhan|chat|tim kiem|dia chi/.test(chuanHoaUi(hint + " " + val))) continue;
    var labelled = laNhanOGame(hint) || laNhanOGame(val);
    var khopAm = focused && trungTiengCuoi(items, b.top, val.toLowerCase());
    var khopNhan = items.some(function(it) {
      return laNhanOGame(it.text) && Math.abs(it.cy - b.centerY()) <= b.height() * 0.65;
    });
    var inWeb = laNodeTrongWeb(n);
    if (!labelled && !khopAm && !khopNhan && !(hasBadge && !hint && (inWeb || focused))) continue;
    if (!inWeb && !gamePage && !hasBadge && !(focused && nhanCheDo(hint || val)) && !khopNhan) continue;
    var score = (labelled || khopNhan ? 100 : 0) + (khopAm ? 80 : 0) + (focused ? 5 : 0);
    if (score > bestScore) {
      best = { node: n, top: b.top, bottom: b.bottom, cy: b.centerY(),
        val: laNhanOGame(val) ? "" : val, hint: hint.toLowerCase() || (laNhanOGame(val) ? val.toLowerCase() : "") };
      bestScore = score;
    }
  }
  return best;
}

function coTheSetText(node, text) {
  try { return laOEditTextGame(node) && !!node.setText(text); } catch (e) { return false; }
}

function danVaoO(node, text) {
  if (!laOEditTextGame(node)) return false;
  if (coTheSetText(node, text)) return true;
  // Chỉ dán vào chính node còn focus. Không bấm tọa độ, không gọi shell/root.
  try {
    if (dangNhap(node) && node.performAction) {
      // Nếu đã có tiếng đầu thì chỉ dán phần còn lại, tránh "thức thức ăn".
      var prefix = String(node.text() || "").toLowerCase();
      if (prefix && !laNhanOGame(prefix) && text.indexOf(prefix) !== 0) return false;
      setClip(prefix && !laNhanOGame(prefix) ? text.slice(prefix.length) : text);
      return !!node.performAction(32768); // AccessibilityNodeInfo.ACTION_PASTE
    }
  } catch (e) {}
  return false;
}

function bamLuaChon(node, expectedText) {
  if (!node || !laNodeTrongWeb(node)) return false;
  try {
    if (String(node.text() || node.desc() || "").trim().toLowerCase() !== expectedText.toLowerCase()) return false;
    var b = node.bounds();
    for (var cur = node, i = 0; cur && i < 3; i++, cur = cur.parent()) {
      var cb = cur.bounds();
      // Không leo lên container lớn có thể chứa nút điều hướng/rời phòng.
      if (cb.width() > Math.max(b.width() * 2, b.width() + 80) || cb.height() > Math.max(b.height() * 2, b.height() + 40)) break;
      var label = String(cur.text() || cur.desc() || "").trim().toLowerCase();
      if (label && label !== expectedText.toLowerCase()) break;
      if (cur.clickable()) return !!cur.click();
    }
  } catch (e) {}
  return false;
}

function guiDapAnAnToan(editNode, questionKey, answer) {
  // Chỉ bấm nút gửi có nhãn rõ ràng, trong cùng WebView và gần ô nhập.
  var acc = docAccessibility();
  if (!autoSendEnabled || lyDoChanManHinh(acc.items, acc.editBoxInfo) || !acc.editBoxInfo) return false;
  var fresh = phanTichManHinhV5(acc.items, acc.singleTiles, acc.editBoxInfo);
  if (!fresh || fresh.questionKey !== questionKey || String(acc.editBoxInfo.node.text() || "").trim() !== answer) return false;
  var b = editNode.bounds();
  for (var i = 0; i < acc.items.length; i++) {
    var it = acc.items[i];
    if (!/^(gui|gui dap an|tra loi|kiem tra|xac nhan dap an)$/.test(chuanHoaUi(it.text))) continue;
    if (Math.abs(it.cy - b.centerY()) > Math.max(b.height() * 2.5, 160)) continue;
    if (bamLuaChon(it.node, it.text)) return true;
  }
  return false;
}

function thucThiDienHoacChamV5(wordStr, sigKey) {
  if (!wordStr || wordStr === "—" || isWorkerBusy || !latestResult) return;
  var expected = latestResult;
  var automatic = !!sigKey;
  if (automatic && (!autoFillEnabled || roundState.attempted)) return;
  if (Date.now() - expected.observedAt > OCR_MAX_AGE_MS) return;
  if (lastAttemptKey === expected.questionKey && Date.now() - lastAttemptAt < (automatic ? 650 : 240)) return;
  var cleanWord = String(wordStr).trim();
  if (expected.cands.indexOf(cleanWord) === -1) return;
  if (expected.copyOnly) {
    if (!automatic) {
      setClip(cleanWord);
      floatWin.txtStatus.setText("Đã sao chép " + cleanWord.toUpperCase());
    }
    return;
  }
  if (expected.source === "ocr" && (ocrBusy || ocrMode === "off")) return;
  var epoch = screenEpoch;
  lastAttemptAt = Date.now();
  lastAttemptKey = expected.questionKey;
  isWorkerBusy = true;

  threads.start(function() {
    try {
      if (automatic && !autoFillEnabled) return;
      var acc = docAccessibility();
      if (epoch !== screenEpoch || lyDoChanManHinh(acc.items, acc.editBoxInfo)) return;
      var fresh = phanTichManHinhV5(acc.items, acc.singleTiles, acc.editBoxInfo);
      if (expected.source === "ocr") {
        // OCR phải đọc lại trước khi thao tác, không dùng ảnh của câu trước.
        if (ocrMode === "off") return;
        var before = khoaKhungHinh(acc);
        var o = docOCR(acc);
        if (!o || ocrMode === "off" || (o.capturedAt && Date.now() - o.capturedAt > OCR_MAX_AGE_MS)) return;
        acc = docAccessibility();
        if (before !== khoaKhungHinh(acc) || lyDoChanManHinh(acc.items, acc.editBoxInfo)) return;
        var afterOcr = phanTichManHinhV5(acc.items, acc.singleTiles, acc.editBoxInfo);
        fresh = docDeTuAnh(o, acc);
        if (!fresh || !fresh.input) return;
        acc.editBoxInfo = fresh.input;
        if (afterOcr && afterOcr.cands.length && fresh && afterOcr.questionKey !== fresh.questionKey) return;
      }
      if (!fresh || fresh.questionKey !== expected.questionKey || fresh.cands.indexOf(cleanWord) === -1) return;
      if (automatic && (!fresh.shouldAutoFill || fresh.cands[0] !== cleanWord || !coTheTuDien(fresh, acc.editBoxInfo))) return;
      if (epoch !== screenEpoch || (automatic && !autoFillEnabled)) return;
      roundState.attempted = true;
      var ok = false, sent = false;
      if (fresh.mode === "CHINH_TA") {
        var option = fresh.options[cleanWord];
        ok = !!option && bamLuaChon(option.node, cleanWord);
      } else if (acc.editBoxInfo && laOEditTextGame(acc.editBoxInfo.node)) {
        ok = danVaoO(acc.editBoxInfo.node, cleanWord);
        if (ok && autoSendEnabled) sent = guiDapAnAnToan(acc.editBoxInfo.node, fresh.questionKey, cleanWord);
      }
      ui.run(function() {
        var status = ok ? "✅ Đã " + (fresh.mode === "CHINH_TA" ? "chọn: " : "điền: ") + cleanWord.toUpperCase()
          : "⚠️ Chưa thao tác được; chạm gợi ý để thử lại";
        if (ok && autoSendEnabled && fresh.mode !== "CHINH_TA" && !sent) status += " — bạn bấm gửi";
        floatWin.txtStatus.setText(status);
      });
    } catch (err) {
      lastError = String(err);
    } finally {
      isWorkerBusy = false;
    }
  });
}

floatWin.btnCand0.click(function() { if (currentCandidates[0]) thucThiDienHoacChamV5(currentCandidates[0], ""); });
floatWin.btnCand1.click(function() { if (currentCandidates[1]) thucThiDienHoacChamV5(currentCandidates[1], ""); });
floatWin.btnCand2.click(function() { if (currentCandidates[2]) thucThiDienHoacChamV5(currentCandidates[2], ""); });

// ---------------- 5. CHẤM ĐIỂM GỢI Ý VÁ TỪ & CHẤM ĐIỂM CẢNH SÁT CHÍNH TẢ ----------------
function chamDiemGoiYVaTu(entry, hintSentence) {
  if (!hintSentence) return 0;
  var lowerH = hintSentence.toLowerCase();
  var score = 0;

  var hWords = lowerH.replace(/[^a-zA-ZàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ\s]/g, " ").split(/\s+/);
  for (var i = 0; i < hWords.length; i++) {
    if (hWords[i] === entry.p1 || hWords[i] === entry.p2) score += 85;
  }

  if (entry.meaning) {
    var mWords = entry.meaning.split(/\s+/);
    for (var j = 0; j < mWords.length; j++) {
      var mw = mWords[j];
      if (mw.length >= 2 && !STOPWORDS_MAP[mw] && lowerH.indexOf(mw) !== -1) {
        score += 45;
      }
    }
  }

  var clues1 = SYLLABLE_CLUES[entry.p1] || "";
  var clues2 = SYLLABLE_CLUES[entry.p2] || "";
  var allClues = (clues1 + " " + clues2).trim();
  if (allClues) {
    var cWords = allClues.split(/\s+/);
    for (var k = 0; k < cWords.length; k++) {
      if (cWords[k].length >= 2 && lowerH.indexOf(cWords[k]) !== -1) {
        score += 35;
      }
    }
  }

  return score;
}

function chamDiemChinhTaV5(rawWord) {
  var w = String(rawWord || "").trim().toLowerCase().replace(/\s+/g, " ");
  var syls = w.split(" ");
  if (syls.length !== 2) return -999;

  var score = 0;
  if (WRONG_WORDS_MAP[w]) score -= 400;
  if (CORE_WORD_MAP[w]) score += 300;
  else if (WORD_MAP[w]) score += 200;

  for (var i = 0; i < 2; i++) {
    var syl = syls[i];
    var nt = boDau(syl);

    if (SINGLE_SYL_MAP[syl]) score += 25;
    else score -= 60;

    // Luật âm tiết đóng p, t, c, ch BẮT BUỘC phải mang dấu sắc hoặc dấu nặng
    if (/(p|t|c|ch)$/.test(nt)) {
      var hasSacNang = /[áắấéếíóốớúứýạặậẹệịọộợụựỵ]/.test(syl);
      var hasWrongTone = /[àằầèềìòồờùừỳảẳẩẻểỉỏổởủửỷãẵẫẽễĩõỗỡũữỹ]/.test(syl);
      if (!hasSacNang || hasWrongTone) score -= 500;
    }

    if (/^c[iyeêìíịỉĩỳýỵỷỹèéẹẻẽềếệểễ]/.test(syl)) score -= 300;
    if (/^k(?!h)[aăâoôơuưàáạảãằắặẳẵầấậẩẫòóọỏõồốộổỗờớợởỡùúụủũừứựửữ]/.test(syl)) score -= 300;
    if (/^q(?!u)/.test(nt)) score -= 300;
    if (/^gh[aăâoôơuưyàáạảãằắặẳẵầấậẩẫòóọỏõồốộổỗờớợởỡùúụủũừứựửữ]/.test(syl)) score -= 300;
    if (/^g(?![hi])[eêièéẹẻẽềếệểễìíịỉĩ]/.test(syl)) score -= 300;
    if (/^ngh[aăâoôơuưyàáạảãằắặẳẵầấậẩẫòóọỏõồốộổỗờớợởỡùúụủũừứựửữ]/.test(syl)) score -= 300;
    if (/^ng(?!h)[eêièéẹẻẽềếệểễìíịỉĩ]/.test(syl)) score -= 300;
  }

  return score;
}

function khopMauVaTu(entry, pat1, pat2) {
  if (pat2) {
    if (entry.len1 !== pat1.length || entry.len2 !== pat2.length) return false;
    for (var i = 0; i < pat1.length; i++) {
      var c1 = pat1[i];
      if (c1 !== "_" && c1 !== "?" && boDau(c1) !== entry.p1NoTone[i]) return false;
    }
    for (var j = 0; j < pat2.length; j++) {
      var c2 = pat2[j];
      if (c2 !== "_" && c2 !== "?" && boDau(c2) !== entry.p2NoTone[j]) return false;
    }
    return true;
  } else {
    if (entry.totalLen !== pat1.length) return false;
    for (var k = 0; k < pat1.length; k++) {
      var ch = pat1[k];
      if (ch !== "_" && ch !== "?" && boDau(ch) !== entry.compactNoTone[k]) return false;
    }
    return true;
  }
}

// ---------------- 6. BỘ PHÂN TÍCH MÀN HÌNH V5 (CHỐNG NHIỄU BÀN PHÍM & TIÊU ĐỀ WEB) ----------------
// Giữ 3 từ có điểm cao nhất, không sắp xếp lại toàn bộ từ điển mỗi nhịp.
var lastChain = null;
function goiYNhanh(seed, prompt) {
  var size = DICT.length;
  if (lastChain && lastChain.size === size && lastChain.prompt === prompt) return lastChain.words;
  var pool = FIRST_SYL_MAP[seed] || [], words = [], scores = [];
  for (var i = 0; i < pool.length; i++) {
    var e = pool[i];
    if (e.word === prompt) continue;
    var score = (e.isCore ? 5000 : 0) + (SYL_FREQ_MAP[e.p2] || 0);
    var at = 0;
    while (at < scores.length && scores[at] >= score) at++;
    if (at >= 3) continue;
    words.splice(at, 0, e.word);
    scores.splice(at, 0, score);
    if (words.length > 3) { words.pop(); scores.pop(); }
  }
  lastChain = { size: size, prompt: prompt, words: words };
  return words;
}

function chuanChu(s) {
  s = String(s || "").trim();
  if (/[\u0300-\u036f]/.test(s)) {
    try { s = String(java.text.Normalizer.normalize(s, java.text.Normalizer.Form.NFC)); }
    catch (e) { if (s.normalize) s = s.normalize("NFC"); }
  }
  return s;
}

function docCacHangChu(items, tiles, top, badge) {
  var w = device.width || 1080, start = 100, rows = [], tol = w * 0.043;
  var i, j;
  for (i = 0; i < items.length; i++) {
    var header = items[i];
    if (header.cy < top - tol && /^((cau\s*)?\d+\s*\/\s*\d+\s*)?ghep chu$/.test(chuanHoaUi(header.text))) {
      start = Math.max(start, header.cy + tol);
    }
  }
  function rowAt(y) {
    for (var k = 0; k < rows.length; k++) if (Math.abs(rows[k].y - y) < tol) return rows[k];
    var row = { y: y, tiles: [], groups: [] };
    rows.push(row);
    return row;
  }
  for (i = 0; i < tiles.length; i++) {
    var t = tiles[i];
    if (t.cy <= start || t.cy >= top - 8 || !/^[a-z]$/.test(boDau(t.ch.toLowerCase()))) continue;
    var row = rowAt(t.cy), dup = false;
    for (j = 0; j < row.tiles.length; j++) {
      // Hai node cùng vị trí là một ô. Hai chữ giống nhau ở hai vị trí vẫn phải giữ.
      if (Math.abs(row.tiles[j].cx - t.cx) < w * 0.025) { dup = true; break; }
    }
    if (!dup) row.tiles.push(t);
  }
  if (badge) {
    for (i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.cy <= start || it.cy >= top - 8 || nhanCheDo(it.text) || laNhanDieuHuong(it.text.toLowerCase())) continue;
      var raw = chuanChu(it.text).replace(/[\u200b-\u200d\ufeff]/g, "");
      var parts = raw.split(/[\s/|,·]+/);
      if (parts.length > 1 && !parts.every(function(p) { return p.length === 1; })) continue;
      var str = parts.join("");
      if (str.length < 2 || str.length > 14 || !/^[a-z]+$/.test(boDau(str.toLowerCase()))) continue;
      if (parts.length === 1 && it.w && it.w < w * 0.15 && str.length > 3) continue;
      var r = rowAt(it.cy);
      if (!r.groups.some(function(g) { return g.s === str && Math.abs(g.x - it.cx) < tol; })) {
        r.groups.push({ s: str, x: it.cx });
      }
    }
  }
  rows.sort(function(a,b) { return a.y - b.y; });
  var best = [], chain = [], prev = -1;
  for (i = 0; i < rows.length; i++) {
    var cur = rows[i];
    cur.tiles.sort(function(a,b) { return a.cx - b.cx; });
    cur.groups.sort(function(a,b) { return a.x - b.x; });
    var grouped = cur.groups.map(function(g) { return g.s; }).join("");
    var letters = cur.tiles;
    if (grouped.length > letters.length) {
      letters = grouped.split("").map(function(ch) { return { ch: ch, cy: cur.y }; });
    }
    if (!letters.length || letters.length > 14) continue;
    if (!badge || cur.y - prev > w * 0.215 || cur.y - prev < w * 0.062) chain = [];
    if (!chain.length && letters.length < (badge ? 2 : 4)) continue;
    chain = chain.concat(letters);
    prev = cur.y;
    if (chain.length > best.length && chain.length <= 14) best = chain.slice();
  }
  return best;
}

function phanTichManHinhV5(items, singleTiles, editBoxInfo) {
  var context = { mode: "", promptKey: "", options: {} };
  var res = phanTichManHinhNoiBo(items, singleTiles, editBoxInfo, context);
  if (!res) return null;
  res.mode = context.mode;
  res.promptKey = context.promptKey;
  res.options = context.options;
  // Không đưa từ gợi ý / nội dung gợi ý vào khóa: chúng không tạo ra câu hỏi mới.
  if (res.mode === "NOI_TU") res.questionKey = "NOI_TU|" + context.promptKey;
  else if (res.mode === "VA_TU") res.questionKey = "VA_TU|" + res.sig.split("|").slice(1, 3).join("|");
  else if (res.mode === "GHEP_CHU") res.questionKey = "GHEP_CHU|" + res.sig.split("|").slice(1, 2).join("|");
  else res.questionKey = res.sig;
  return res;
}

function phanTichManHinhNoiBo(items, singleTiles, editBoxInfo, context) {
  if (lyDoChanManHinh(items, editBoxInfo)) return null;
  var sh = device.height || 2400;
  var editTop = editBoxInfo ? editBoxInfo.top : Math.round(sh * 0.78);
  var editVal = editBoxInfo ? editBoxInfo.val : "";
  var editHint = editBoxInfo ? editBoxInfo.hint : "";

  // 1. NHẬN DIỆN CHẾ ĐỘ CHƠI CHÍNH XÁC (Không bao giờ bị tiêu đề "Nối Từ Online" đánh lừa!)
  var hasChinhTaBadge = false;
  var hasGhepChuBadge = false;
  var hasVaTuBadge = false;
  var hasNoiTuBadge = false;

  if (nhanCheDo(editHint) === "GHEP_CHU" || nhanCheDo(editVal) === "GHEP_CHU") {
    hasGhepChuBadge = true;
  }
  if (nhanCheDo(editHint) === "VA_TU" || nhanCheDo(editVal) === "VA_TU") {
    hasVaTuBadge = true;
  }

  for (var i = 0; i < items.length; i++) {
    var badge = nhanCheDo(items[i].text);
    if (badge === "CHINH_TA") hasChinhTaBadge = true;
    if (badge === "GHEP_CHU") hasGhepChuBadge = true;
    if (badge === "VA_TU") hasVaTuBadge = true;
    if (badge === "NOI_TU") hasNoiTuBadge = true;
  }

  // =========================================================================
  // ƯU TIÊN 1: 🚨 CẢNH SÁT CHÍNH TẢ (Chỉ xét các lựa chọn khi có nhãn chính tả)
  // =========================================================================
  var twoSylCandidates = [];
  var seenOpt = {};
  for (var m = 0; hasChinhTaBadge && m < items.length; m++) {
    var it = items[m];
    if (it.cy < 160) continue;
    // Tách nếu 1 node chứa nhiều dòng
    var subLines = it.text.split(/\r?\n/);
    for (var sl = 0; sl < subLines.length; sl++) {
      var cl = subLines[sl].trim().toLowerCase().replace(/\s+/g, " ");
      if (laNhanDieuHuong(cl) || nhanCheDo(cl)) continue;
      var wParts = cl.split(" ");
      if (wParts.length === 2 && cl.length >= 4 && cl.length <= 18) {
        if (/^[a-zA-ZàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ\s]+$/.test(cl)) {
          if (!seenOpt[cl]) {
            seenOpt[cl] = 1;
            twoSylCandidates.push({
              word: cl,
              score: chamDiemChinhTaV5(cl),
              cx: it.cx,
              cy: it.cy,
              node: it.node
            });
          }
        }
      }
    }
  }

  if (hasChinhTaBadge && twoSylCandidates.length >= 2) {
    context.mode = "CHINH_TA";
    context.options = {};
    for (var oc = 0; oc < twoSylCandidates.length; oc++) {
      context.options[twoSylCandidates[oc].word] = twoSylCandidates[oc];
    }

    var timTuSai = false;
    for (var sIdx = 0; sIdx < items.length; sIdx++) {
      var st = items[sIdx].text.toLowerCase().trim();
      if (st === "sai" || st.indexOf("chọn từ sai") !== -1) timTuSai = true;
    }

    twoSylCandidates.sort(function(a, b) {
      return timTuSai ? (a.score - b.score) : (b.score - a.score);
    });

    var winWord = twoSylCandidates[0].word;
    var sigCT = "CHINH_TA|" + twoSylCandidates.map(function(o) { return o.word; }).sort().join("|");
    return {
      sig: sigCT,
      detected: "🚨 Cảnh sát chính tả (" + twoSylCandidates.length + " từ): " + twoSylCandidates.slice(0, 4).map(function(o) { return o.word; }).join(", "),
      status: "✅ CHỌN ĐÁP ÁN: " + winWord.toUpperCase(),
      cands: twoSylCandidates.slice(0, 3).map(function(o) { return o.word; }),
      shouldAutoFill: true
    };
  }

  if (hasChinhTaBadge || !editBoxInfo || (!editBoxInfo.preview && !laOEditTextGame(editBoxInfo.node))) return null;

  // =========================================================================
  // Ghép chữ: gom cả hàng cuối kể cả khi hàng này chỉ còn một ô.
  var bestTileRow = hasVaTuBadge || hasNoiTuBadge ? [] :
    docCacHangChu(items, singleTiles, editTop, hasGhepChuBadge);
  if (hasGhepChuBadge || bestTileRow.length >= 4) {
    if (bestTileRow.length >= 4) {
      context.mode = "GHEP_CHU";
      var rawChars = bestTileRow.map(function(x) { return x.ch; }).join("");
      var sTone = sapXepKyTu(rawChars);
      var sNoTone = sapXepKyTu(boDau(rawChars));

      var matches = (ANAGRAM_TONE_MAP[sTone] || []).slice();
      if (matches.length === 0) {
        matches = (ANAGRAM_NOTONE_MAP[sNoTone] || []).slice();
      }

      var ghepHint = "";
      for (var gh = 0; gh < items.length; gh++) {
        if (items[gh].cy > 120 && items[gh].cy < editTop - 10 && items[gh].text.length >= 15 && !UI_IGNORE_MAP[items[gh].text.toLowerCase()] && !laChuBangNoi(items[gh].text)) {
          ghepHint = items[gh].text;
        }
      }

      if (matches.length > 0) {
        // Ưu tiên từ nằm trong bộ 8.152 từ chuẩn lên trước
        matches.sort(function(a, b) {
          var scoreA = (a.isCore ? 50 : 0) + (ghepHint ? chamDiemGoiYVaTu(a, ghepHint) : 0);
          var scoreB = (b.isCore ? 50 : 0) + (ghepHint ? chamDiemGoiYVaTu(b, ghepHint) : 0);
          return scoreB - scoreA;
        });
        var bestHintScore = ghepHint ? chamDiemGoiYVaTu(matches[0], ghepHint) : 0;
        var nextHintScore = matches.length > 1 && ghepHint ? chamDiemGoiYVaTu(matches[1], ghepHint) : 0;
        var isSolved = matches.length === 1 || (bestHintScore >= 70 && bestHintScore - nextHintScore >= 35);
        return {
          sig: "GHEP_CHU|" + sTone + "|" + ghepHint,
          detected: "🧩 Ghép chữ: " + bestTileRow.map(function(x) { return x.ch; }).join(" / "),
          status: "✅ Ghép thành công: " + matches[0].word.toUpperCase(),
          cands: matches.slice(0, 3).map(function(x) { return x.word; }),
          shouldAutoFill: isSolved
        };
      } else {
        return {
          sig: "GHEP_CHU_WAIT|" + sTone,
          detected: "🧩 Ghép chữ: " + bestTileRow.map(function(x) { return x.ch; }).join(" / "),
          status: "⏳ Chưa tìm thấy từ khớp trong từ điển",
          cands: [],
          shouldAutoFill: false
        };
      }
    } else if (hasGhepChuBadge) {
      context.mode = "GHEP_CHU";
      return {
        sig: "GHEP_CHU_WAIT|tiles",
        detected: "🧩 Ghép chữ: chưa đọc đủ ô chữ",
        status: "⏳ Đang đọc các ô chữ...",
        cands: [],
        shouldAutoFill: false
      };
    }
  }

  // =========================================================================
  // ƯU TIÊN 3: 🎟️ VÁ TỪ (Ảnh 1 & 2: "n a _   c _ _" + Gợi ý ở giây 13)
  // =========================================================================
  var pat1 = "", pat2 = "";
  var displayPattern = "";

  for (var v = 0; v < items.length; v++) {
    var itV = items[v];
    if (itV.cy > editTop) continue; // Chỉ quét phía trên ô nhập liệu
    var lineV = itV.text.trim().replace(/[—–−＿▢□☐]/g, "_");
    if (hasVaTuBadge) lineV = lineV.replace(/[-?]/g, "_");
    if (!/^[a-z_ ]+$/i.test(boDau(lineV))) continue;
    if (lineV.indexOf("_") !== -1 && lineV.length >= 3 && lineV.length <= 30) {
      displayPattern = lineV;
      if (/\s{2,}/.test(lineV)) {
        var twoGroups = lineV.split(/\s{2,}/);
        if (twoGroups.length === 2) {
          pat1 = twoGroups[0].replace(/\s+/g, "").toLowerCase();
          pat2 = twoGroups[1].replace(/\s+/g, "").toLowerCase();
        }
      }
      if (!pat1) {
        var tokensV = lineV.split(/\s+/);
        if (tokensV.length === 2 && (tokensV[0].length > 1 || tokensV[1].length > 1)) {
          pat1 = tokensV[0].toLowerCase();
          pat2 = tokensV[1].toLowerCase();
        } else {
          pat1 = lineV.replace(/\s+/g, "").toLowerCase();
          pat2 = "";
        }
      }
      break;
    }
  }

  if (!pat1 && singleTiles.length >= 4) {
    var vaTiles = [];
    for (var vt = 0; vt < singleTiles.length; vt++) {
      if (singleTiles[vt].cy > 100 && singleTiles[vt].cy < editTop - 10) {
        vaTiles.push(singleTiles[vt]);
      }
    }
    var hasUnderscore = false;
    for (var uIdx = 0; uIdx < vaTiles.length; uIdx++) {
      if (vaTiles[uIdx].ch === "_" || vaTiles[uIdx].ch === "?") hasUnderscore = true;
    }
    if (hasUnderscore && vaTiles.length >= 4 && vaTiles.length <= 13) {
      vaTiles.sort(function(a, b) { return a.cx - b.cx; });
      var maxGap = 0, splitIdx = -1;
      for (var g = 1; g < vaTiles.length; g++) {
        var gap = vaTiles[g].cx - vaTiles[g - 1].cx;
        if (gap > maxGap) { maxGap = gap; splitIdx = g; }
      }
      var avgGap = (vaTiles[vaTiles.length - 1].cx - vaTiles[0].cx) / (vaTiles.length - 1);
      if (splitIdx > 0 && maxGap > avgGap * 1.32) {
        pat1 = vaTiles.slice(0, splitIdx).map(function(x) { return x.ch; }).join("").toLowerCase();
        pat2 = vaTiles.slice(splitIdx).map(function(x) { return x.ch; }).join("").toLowerCase();
        displayPattern = pat1 + "   " + pat2;
      } else {
        pat1 = vaTiles.map(function(x) { return x.ch; }).join("").toLowerCase();
        displayPattern = pat1;
      }
    }
  }

  if (pat1 || hasVaTuBadge) {
    context.mode = "VA_TU";
    if (pat1) {
      var hintLines = [];
      for (var vh = 0; vh < items.length; vh++) {
        var itH = items[vh];
        if (itH.cy > 120 && itH.cy < editTop - 5) {
          var txtH = itH.text.trim();
          var normH = txtH.replace(/[—–−＿▢□☐]/g, "_");
          var lowH = txtH.toLowerCase();
          if (laChuBangNoi(txtH)) continue;
          if (normH !== displayPattern && normH.indexOf("_") === -1 && txtH.length >= 12 && !UI_IGNORE_MAP[lowH]) {
            hintLines.push({ cy: itH.cy, text: txtH });
          }
        }
      }
      hintLines.sort(function(a, b) { return a.cy - b.cy; });
      var vaHint = hintLines.map(function(h) { return h.text; }).join(" ");

      var pool = pat2
        ? (LEN_BUCKET[pat1.length + ":" + pat2.length] || [])
        : (LEN_BUCKET["T:" + pat1.length] || []);
      var cands = [];
      for (var dIdx = 0; dIdx < pool.length; dIdx++) {
        var ent = pool[dIdx];
        if (ent && khopMauVaTu(ent, pat1, pat2)) cands.push(ent);
      }

      if (cands.length > 0) {
        cands.sort(function(a, b) {
          var sA = (vaHint ? chamDiemGoiYVaTu(a, vaHint) : 0) + (a.isCore ? 10 : 0);
          var sB = (vaHint ? chamDiemGoiYVaTu(b, vaHint) : 0) + (b.isCore ? 10 : 0);
          return sB - sA;
        });
        var bestHintScore = vaHint ? chamDiemGoiYVaTu(cands[0], vaHint) : 0;
        var nextHintScore = cands.length > 1 && vaHint ? chamDiemGoiYVaTu(cands[1], vaHint) : 0;
        var solvedNow = cands.length === 1 || (bestHintScore >= 70 && bestHintScore - nextHintScore >= 35);
        return {
          sig: "VA_TU|" + pat1 + "|" + pat2 + "|" + vaHint,
          detected: "🎟️ Vá từ: " + displayPattern + (vaHint ? (" (+Gợi ý: " + vaHint.slice(0, 26) + "...)") : ""),
          status: solvedNow
            ? ("⚡ Chốt đáp án: " + cands[0].word.toUpperCase())
            : ("⏳ Có " + cands.length + " từ (" + cands.slice(0, 2).map(function(x) { return x.word; }).join(", ") + "...) -> Chờ gợi ý giây 13!"),
          cands: cands.slice(0, 3).map(function(x) { return x.word; }),
          shouldAutoFill: solvedNow
        };
      }
      return {
        sig: "VA_TU_WAIT|" + pat1 + "|" + pat2,
        detected: "🎟️ Vá từ: " + (displayPattern || "đang đọc mẫu"),
        status: "⏳ Chưa có từ khớp mẫu trong từ điển",
        cands: [],
        shouldAutoFill: false
      };
    }
    return {
      sig: "VA_TU_WAIT|badge",
      detected: "🎟️ Vá từ: đang đọc ô chữ",
      status: "⏳ Đang đọc mẫu vá từ...",
      cands: [],
      shouldAutoFill: false
    };
  }

  // =========================================================================
  // ƯU TIÊN 4: 🔗 NỐI TỪ — không đoạt màn đã có mẫu gạch dưới / ô ghép chữ
  // =========================================================================
  var coMauKhac = hasChinhTaBadge || hasGhepChuBadge || hasVaTuBadge || !!pat1 || bestTileRow.length >= 4;
  if (hasNoiTuBadge || !coMauKhac) {
    context.mode = "NOI_TU";
    var promptWord = "", promptCy = -1;
    // Chỉ tìm thẻ từ gốc nằm PHÍA TRÊN ô nhập liệu (cy < editTop) để không bao giờ đọc nhầm Gboard clipboard ("📋 hoa bia") hay bóng chat!
    for (var n = 0; n < items.length; n++) {
      var itN = items[n];
      if (itN.cy > 140 && itN.cy < editTop - 10) {
        var wClean = itN.text.trim().toLowerCase().replace(/\s+/g, " ");
        if (!laNhanDieuHuong(wClean) && !nhanCheDo(wClean) && wClean.split(" ").length === 2 && wClean.length <= 18) {
          if (editVal && editVal.split(/\s+/).length === 1) {
            if (!khopTieng(wClean.split(" ")[1], editVal.toLowerCase())) continue;
            wClean = wClean.split(" ")[0] + " " + editVal.toLowerCase();
          }
          if (/^[a-zA-ZàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ\s]+$/.test(wClean)) {
            // Chọn từ gần ô nhập nhất; không lấy nhãn điều hướng phía trên.
            if (!promptWord || itN.cy > promptCy) { promptWord = wClean; promptCy = itN.cy; }
          }
        }
      }
    }

    var seedSyl = "";
    if (promptWord) {
      var pParts = promptWord.split(" ");
      seedSyl = pParts[pParts.length - 1];
    }

    if (seedSyl) {
      var promptKey = promptWord;
      context.promptKey = promptKey;
      var filtered = goiYNhanh(seedSyl, promptKey);
      if (filtered.length > 0) {
        var choice = filtered[0];
        return {
          sig: "NOI_TU|" + promptKey + "|" + choice,
          detected: "🔗 Nối từ: " + (promptWord || seedSyl) + " → nối âm " + seedSyl,
          status: "✅ Tự điền chuẩn: " + choice.toUpperCase(),
          cands: filtered.slice(0, 3),
          shouldAutoFill: true
        };
      }
    }
    if (hasNoiTuBadge) {
      return {
        sig: "NOI_TU_WAIT",
        detected: "🔗 Nối từ: chưa thấy từ gốc",
        status: "⏳ Đang chờ từ trên thẻ...",
        cands: [],
        shouldAutoFill: false
      };
    }
  }

  return null;
}

// ---------------- 7. ĐỌC MÀN HÌNH: ACCESSIBILITY, OCR KHI THIẾU CHỮ ----------------
function laChuBangNoi(clean) {
  if (!clean) return true;
  if (clean.indexOf("Vua Tiếng Việt V1.1") !== -1 || clean.indexOf("Vua Tiếng Việt V6") !== -1 || clean.indexOf("Vua Tiếng Việt V5") !== -1) return true;
  if (clean.indexOf("Đang quét màn hình") !== -1) return true;
  if (clean.indexOf("[Tự điền:") !== -1 || clean.indexOf("[Tự gửi:") !== -1) return true;
  if (clean.indexOf("OCR:") === 0) return true;
  if (/^\d+ từ$/.test(clean)) return true;
  if (clean.indexOf("Đang nạp") !== -1 || clean.indexOf("Chạm từ bên dưới") !== -1) return true;
  if (clean.indexOf("Đã điền") !== -1 || clean.indexOf("Đã chạm") !== -1 || clean.indexOf("Không điền") !== -1) return true;
  if (/^[123]\.\s+/.test(clean)) return true;
  if (clean === "✿" || clean === "!") return true;
  return false;
}

function napNodeVao(n, items, singleTiles, editHolder) {
  var cls = String(n.className() || "");
  var b = n.bounds();
  var raw = n.text() || n.desc();
  var clean = raw ? chuanChu(raw) : "";
  if (cls.indexOf("EditText") !== -1 || (typeof n.editable === "function" && n.editable())) {
    if (laOEditTextGame(n)) editHolder.edits.push(n);
    else if (/^(https?:\/\/)?(www\.)?noitu\.fun(\/|$)/i.test(clean)) editHolder.gamePage = true;
    return;
  }
  if (!clean || laChuBangNoi(clean) || laBanPhim(n)) return;
  if (/^(https?:\/\/)?(www\.)?noitu\.fun(\/|$)/i.test(clean)) editHolder.gamePage = true;
  // Các ô rời có thể không có WebView cha dù nhãn và ô nhập có.
  var oneLetter = clean.length === 1 && /^[a-z_?]$/.test(boDau(clean.toLowerCase()));
  if (!oneLetter && !laNodeTrongWeb(n)) {
    items = editHolder.other;
    singleTiles = editHolder.otherTiles;
  }
  clean = clean.replace(/[—–−＿]/g, "_");
  if (oneLetter || clean === "_") {
    singleTiles.push({ ch: clean, cx: b.centerX(), cy: b.centerY(), left: b.left, top: b.top, h: b.height(), w: b.width() });
  } else {
    items.push({ text: clean, cx: b.centerX(), cy: b.centerY(), h: b.height(), w: b.width(), node: n });
  }
}

function docAccessibility() {
  var items = [], singleTiles = [], editHolder = { edits: [], other: [], otherTiles: [], gamePage: false };
  function nhanDanhSach(list) {
    if (!list) return;
    for (var i = 0; i < list.length; i++) {
      try { napNodeVao(list[i], items, singleTiles, editHolder); } catch (e2) {}
    }
  }
  // Chỉ duyệt cây Trợ năng một lượt nếu máy cho phép.
  var list = null;
  try {
    if (typeof classNameMatches === "function") {
      list = classNameMatches(/^(android\.widget\.(TextView|Button|EditText|ImageView|CheckedTextView)|android\.view\.(View|ViewGroup))$/).visibleToUser(true).find();
    }
  } catch (e) {}
  if (list && list.length) nhanDanhSach(list);
  else {
    var types = ["android.widget.TextView", "android.widget.Button", "android.widget.EditText",
      "android.view.View", "android.view.ViewGroup", "android.widget.ImageView", "android.widget.CheckedTextView"];
    for (var t = 0; t < types.length; t++) {
      try { nhanDanhSach(className(types[t]).visibleToUser(true).find()); } catch (e1) {}
    }
  }
  // Một số trình duyệt không trả về WebView cha. Chỉ dùng phương án này
  // khi trang, nhãn vòng chơi hoặc ô trả lời cho biết đây là câu hỏi.
  var other = editHolder.other;
  var allowOther = editHolder.gamePage || other.some(function(it) { return !!nhanCheDo(it.text); }) ||
    editHolder.edits.some(function(n) { return !!nhanCheDo(docHint(n)); });
  var isPuzzle = items.concat(other).some(function(it) { return nhanCheDo(it.text) === "GHEP_CHU"; }) ||
    editHolder.edits.some(function(n) { return nhanCheDo(docHint(n)) === "GHEP_CHU"; });
  if (allowOther && !items.length) {
    items = other;
    singleTiles = singleTiles.concat(editHolder.otherTiles);
  } else if (other.length) {
    if (isPuzzle) singleTiles = singleTiles.concat(editHolder.otherTiles);
    // Giữ dấu hiệu dừng kể cả khi hộp thoại thuộc cửa sổ khác.
    items = items.concat(other.filter(function(it) {
      return !!lyDoChanManHinh([it], null) || !!nhanCheDo(it.text) || (isPuzzle && it.text.length <= 32 &&
        /^[a-z\s/|,·]+$/.test(boDau(it.text.toLowerCase()))) ||
        (editHolder.gamePage && editHolder.edits.some(function(n) {
          return dangNhap(n) && trungTiengCuoi([it], n.bounds().top, String(n.text() || "").trim().toLowerCase());
        }));
    }));
  }
  return { items: items, singleTiles: singleTiles, edits: editHolder.edits, gamePage: editHolder.gamePage,
    editBoxInfo: chonOEditTextGame(editHolder.edits, items, editHolder.gamePage) };
}

function hienQuyen(s) {
  if (captureState === s) return;
  captureState = s;
  ui.run(function() { floatWin.btnCapture.setText(s); });
}

// Không phụ thuộc vào việc Chrome đã trả về ô nhập chưa.
// Từ chối hoặc mất quyền chỉ thử lại khi người dùng yêu cầu.
function xinQuyenNen(thuLai) {
  if (ocrMode === "off" || captureRequestBusy) return;
  if (screenCaptureOn) {
    captureError = "";
    hienQuyen("Đã cấp quyền");
    return;
  }
  if (screenCaptureTried && !thuLai) return;
  captureRequestBusy = true;
  screenCaptureTried = true;
  captureError = "";
  hienQuyen("Đang xin quyền…");
  threads.start(function() {
    try {
      if (typeof requestScreenCapture === "function") {
        screenCaptureOn = !!requestScreenCapture(false);
      } else {
        screenCaptureOn = !!images.requestScreenCapture(false);
      }
      if (!screenCaptureOn) captureError = "Chưa được phép chụp màn hình";
    } catch (err) {
      screenCaptureOn = false;
      captureError = "Lỗi xin quyền chụp màn hình";
      lastError = String(err);
    } finally {
      captureRequestBusy = false;
      if (ocrMode !== "off") hienQuyen(screenCaptureOn ? "Đã cấp quyền" : "Xin lại quyền");
    }
  });
}

function chuanHoaOcr(s) {
  return String(s || "").replace(/[—–−＿▢□☐]/g, "_").replace(/\s+/g, " ").trim();
}

function boundsCenter(b) {
  if (!b) return null;
  try {
    if (typeof b.centerX === "function") {
      return { cx: b.centerX(), cy: b.centerY(), top: b.top, bottom: b.bottom, left: b.left, w: b.width(), h: b.height() };
    }
  } catch (e) {}
  if (typeof b.left === "number" && typeof b.right === "number") {
    return {
      cx: (b.left + b.right) / 2,
      cy: (b.top + b.bottom) / 2,
      top: b.top,
      bottom: b.bottom,
      left: b.left,
      w: b.right - b.left,
      h: b.bottom - b.top
    };
  }
  if (b.bounds) return boundsCenter(b.bounds);
  return null;
}

function pushOcrObj(obj, into) {
  if (obj === null || obj === undefined) return;
  if (typeof obj.size === "function" && typeof obj.get === "function") {
    for (var idx = 0; idx < obj.size(); idx++) pushOcrObj(obj.get(idx), into);
    return;
  }
  var kids = obj.children;
  if ((!kids || !kids.length) && obj.getTextBlocks) {
    try { kids = obj.getTextBlocks(); } catch (eB) {}
  }
  if (kids && typeof kids.size === "function" && typeof kids.length !== "number") {
    var tmp = [];
    for (var js = 0; js < kids.size(); js++) tmp.push(kids.get(js));
    kids = tmp;
  }
  if (kids && kids.length) {
    for (var i = 0; i < kids.length; i++) pushOcrObj(kids[i], into);
    return;
  }
  var text = obj.text || obj.words || obj.label || "";
  if (!text && obj.getText) { try { text = obj.getText(); } catch (eT) {} }
  if (!text && obj.getLabel) { try { text = obj.getLabel(); } catch (eL) {} }
  text = chuanHoaOcr(text);
  if (!text) return;
  if (typeof obj.confidence === "number" && obj.confidence < 0.2) return;
  var bb = boundsCenter(obj.bounds || obj.rect || obj.frame);
  if (!bb && obj.getBounds) bb = boundsCenter(obj.getBounds());
  if (!bb && obj.getBoundingBox) bb = boundsCenter(obj.getBoundingBox());
  if (!bb && typeof obj.left === "number") bb = boundsCenter(obj);
  if (!bb) return;
  into.push({ text: text, cx: bb.cx, cy: bb.cy, top: bb.top, bottom: bb.bottom, left: bb.left, w: bb.w, h: bb.h });
}

function blocksToItems(blocks, overlay) {
  var items = [];
  var singleTiles = [];
  var editBoxInfo = null;
  var letterRe = /^[a-z_?]$/;
  for (var i = 0; i < blocks.length; i++) {
    var bl = blocks[i];
    if (overlay && bl.cx >= overlay.x && bl.cx <= overlay.x + overlay.w &&
        bl.cy >= overlay.y && bl.cy <= overlay.y + overlay.h) continue;
    var clean = chuanChu(bl.text);
    if (!clean || laChuBangNoi(clean)) continue;
    var low = clean.toLowerCase();
    if (clean.length === 1 && letterRe.test(boDau(clean.toLowerCase()))) {
      singleTiles.push({ ch: clean, cx: bl.cx, cy: bl.cy, left: bl.cx, top: bl.cy, h: bl.h || 40 });
    } else {
      items.push({ text: clean, cx: bl.cx, cy: bl.cy, h: bl.h, w: bl.w, node: null });
    }
  }
  return { items: items, singleTiles: singleTiles, editBoxInfo: editBoxInfo };
}

// OCR thường bỏ nét gạch hồng. Chỉ đo các nét ngay dưới một hàng chữ
// của thẻ Vá từ, không dùng vị trí này để bấm hay suy đoán ô nhập.
function boSungMauVaTu(img, parsed, acc) {
  try {
    var input = acc && acc.editBoxInfo;
    var all = parsed.items.concat(acc ? acc.items : []);
    var va = (input && nhanCheDo(input.hint) === "VA_TU") ||
      all.some(function(it) { return nhanCheDo(it.text) === "VA_TU"; });
    if (!va || lyDoChanManHinh(all, input)) return;
    var bitmap = img.getBitmap ? img.getBitmap() : null;
    var read = bitmap ? function(x, y) { return bitmap.getPixel(x, y); } :
      function(x, y) { return img.pixel(x, y); };
    var width = img.getWidth(), height = img.getHeight();
    var top = height * 0.18, bottom = input ? input.top : height * 0.75;
    for (var j = 0; j < all.length; j++) {
      if (laNhanOGame(all[j].text)) bottom = Math.min(bottom, all[j].cy);
      else if (nhanCheDo(all[j].text) === "VA_TU") top = Math.max(top, all[j].cy);
    }
    var parts = parsed.items.concat(parsed.singleTiles).filter(function(it) {
      return it.cy > top && it.cy < bottom && it.h > 0 && it.h < width * 0.12;
    }).sort(function(a, b) { return a.cy - b.cy; });
    var checked = 0;
    while (parts.length && checked < 4) {
      var first = parts.shift(), row = [first];
      while (parts.length && parts[0].cy - first.cy < width * 0.028) row.push(parts.shift());
      row.sort(function(a,b) { return a.cx - b.cx; });
      var txt = row.map(function(it) { return it.text || it.ch; }).join("").replace(/\s/g, "").toLowerCase();
      if (!/^[a-z]{1,11}$/.test(boDau(txt)) || laNhanDieuHuong(txt)) continue;
      checked++;
      var base = Math.round(first.cy + first.h / 2);
      var step = Math.max(1, Math.floor(width / 330)), bars = [];
      for (var y = base - Math.round(width * 0.012); y <= base + width * 0.018; y += step) {
        var runs = [], start = -1;
        for (var x = Math.round(width * 0.07); x < width * 0.94; x += step) {
          var rgb = read(x, y), r = (rgb >> 16) & 255, g = (rgb >> 8) & 255, b = rgb & 255;
          if (r > 202 && r - g > 43 && g > 55 && b - g > 24 && r - b > 13) {
            if (start < 0) start = x;
          } else if (start >= 0) {
            if (x - start > width * 0.015 && x - start < width * 0.065) {
              runs.push({ ch: "_", cx: (start + x) / 2, cy: first.cy, w: x - start });
            }
            start = -1;
          }
        }
        if (runs.length > bars.length) bars = runs;
      }
      if (!bars.length || bars.length + txt.length < 4 || bars.length + txt.length > 13) continue;
      // Đo vị trí chữ bằng cột điểm tối kể cả khi OCR gộp nhiều chữ vào một dòng.
      var xs = [], left = -1, last = 0;
      var high = Math.round(base - width * 0.053), low = base + width * 0.003;
      for (var col = Math.round(width * 0.07); col < width * 0.94; col += step) {
        var dark = false;
        for (var yy = high; yy <= low; yy += step * 2) {
          var c = read(col, yy);
          if (((c >> 16) & 255) < 90 && ((c >> 8) & 255) < 110 && (c & 255) < 100) { dark = true; break; }
        }
        if (dark) {
          if (left < 0) left = col;
          last = col;
        } else if (left >= 0 && col - last >= step * 2) {
          if (last - left + step >= width * 0.005) xs.push((left + last) / 2);
          left = -1;
        }
      }
      if (xs.length !== txt.length) continue;
      for (var i = 0; i < xs.length; i++) bars.push({ ch: txt.charAt(i), cx: xs[i], cy: first.cy });
      bars.sort(function(a,b) { return a.cx - b.cx; });
      var gap = 0, cut = 0;
      for (var k = 1; k < bars.length; k++) {
        var dx = bars[k].cx - bars[k - 1].cx;
        if (dx > gap) { gap = dx; cut = k; }
      }
      var avg = (bars[bars.length - 1].cx - bars[0].cx) / (bars.length - 1);
      if (avg < width * 0.018 || avg > width * 0.095) continue;
      var pat = bars.map(function(it) { return it.ch; }).join("");
      if (gap > avg * 1.32) pat = pat.slice(0, cut) + "   " + pat.slice(cut);
      parsed.items.unshift({ text: pat, cx: width / 2, cy: first.cy, node: null });
      return;
    }
  } catch (e) { /* Có thể dùng trực tiếp gạch dưới do OCR trả về. */ }
}

function laManGhep(acc) {
  if (!acc) return false;
  var b = acc.editBoxInfo;
  return !!((b && nhanCheDo(b.hint) === "GHEP_CHU") ||
    acc.items.some(function(it) { return nhanCheDo(it.text) === "GHEP_CHU"; }));
}

// Đọc lưới trên vùng phía trên ô nhập. Pixel chỉ dùng để nhận chữ, không để bấm.
function layOChu(img, acc) {
  if (!img.getWidth || !img.getHeight) return [];
  var w = img.getWidth(), h = img.getHeight();
  var scale = w / (device.width || w);
  var y0 = Math.floor(0.12 * h), y1 = Math.min(h, Math.ceil(acc.editBoxInfo ? acc.editBoxInfo.top * scale : h * 0.74));
  for (var k = 0; k < acc.items.length; k++) {
    var label = acc.items[k];
    if (nhanCheDo(label.text) === "GHEP_CHU" && !laNhanOGame(label.text) && label.cy * scale < y1 - w * 0.10) {
      y0 = Math.max(y0, Math.floor(label.cy * scale));
    }
  }
  if (y1 - y0 < w * 0.07) return [];
  var bmp = img.getBitmap ? img.getBitmap() : null, pixels = null;
  if (bmp && bmp.getPixels && typeof java !== "undefined") {
    try {
      pixels = java.lang.reflect.Array.newInstance(java.lang.Integer.TYPE, w * (y1 - y0));
      bmp.getPixels(pixels, 0, w, 0, y0, w, y1 - y0);
    } catch (e) { pixels = null; }
  }
  function read(x,y) {
    if (pixels) return pixels[(y - y0) * w + x];
    return bmp ? bmp.getPixel(x,y) : img.pixel(x,y);
  }
  var step = Math.max(2, Math.round(w / 170)), nx = Math.floor((w - 1) / step);
  var ny = Math.floor((y1 - y0 - 1) / step), grid = [], out = [];
  for (var y = 0; y < ny; y++) {
    for (var x = 0; x < nx; x++) {
      var color = read(x * step, y0 + y * step);
      grid.push(((color >> 16) & 255) > 218 && ((color >> 8) & 255) > 210 && (color & 255) > 190);
    }
  }
  var offsets = [-nx, nx, -1, 1];
  for (var id = 0; id < grid.length; id++) {
    if (!grid[id]) continue;
    var q = [id], x0 = nx, x1 = 0, minY = ny, maxY = 0;
    grid[id] = false;
    for (var j = 0; j < q.length; j++) {
      var cur = q[j], px = cur % nx, py = Math.floor(cur / nx);
      x0 = Math.min(x0, px); x1 = Math.max(x1, px);
      minY = Math.min(minY, py); maxY = Math.max(maxY, py);
      for (var d = 0; d < 4; d++) {
        var next = cur + offsets[d];
        if ((d === 2 && !px) || (d === 3 && px === nx - 1) || !grid[next]) continue;
        grid[next] = false;
        q.push(next);
      }
    }
    var width = (x1-x0+1) * step, height = (maxY-minY+1) * step;
    if (width < w * 0.063 || width > w * 0.165 || Math.abs(width - height) > width * 0.19 ||
        q.length * step * step < 0.55 * width * height) continue;
    var cx = (x0+x1)*step/2, cy = y0 + (minY+maxY)*step/2;
    var feature = mauNetChu(read, cx, cy, Math.min(width,height));
    if (feature) out.push({ cx: cx/scale, cy: cy/scale, h: height/scale, f: feature });
  }
  if (out.length < 4 || out.length > 14) return [];
  out.sort(function(a,b) { return Math.abs(a.cy-b.cy) < a.h * 0.40 ? a.cx-b.cx : a.cy-b.cy; });
  return out;
}

// Mã hoá nét tối trong từng ô thành mật độ mực trên lưới nhỏ.
// Chuẩn hóa theo chiều cao, chiều rộng thực của nét để chịu được thay đổi tỉ lệ.
function mauNetChu(read, cx, cy, side) {
  var xs = [], ys = [], xMin = side, yMin = side, xMax = -side, yMax = -side;
  var bound = Math.floor(side * 0.335);
  for (var y = -bound; y <= bound; y++) {
    for (var x = -bound; x <= bound; x++) {
      var c = read(Math.round(cx + x), Math.round(cy + y));
      if (((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255) > 410) continue;
      xs.push(x); ys.push(y);
      xMin = Math.min(xMin,x); xMax = Math.max(xMax,x);
      yMin = Math.min(yMin,y); yMax = Math.max(yMax,y);
    }
  }
  if (xs.length < side * side * 0.008) return null;
  var width = xMax-xMin+1, height = yMax-yMin+1, vec = [];
  for (var k = 0; k < 120; k++) vec.push(0);
  for (var i = 0; i < xs.length; i++) {
    var dx = (xs[i]-xMin+0.5)*10/width-0.5, dy = (ys[i]-yMin+0.5)*12/height-0.5;
    var a = Math.floor(dx), b = Math.floor(dy);
    for (var u = a; u <= a+1; u++) {
      for (var v = b; v <= b+1; v++) {
        if (u >= 0 && v >= 0 && u < 10 && v < 12) vec[v*10+u] += (1-Math.abs(dx-u))*(1-Math.abs(dy-v));
      }
    }
  }
  var code = "";
  for (var s = 0; s < vec.length; s++) code += String(Math.min(9,Math.round(vec[s]*1080/(width*height))));
  return [Math.round(100*width/side), Math.round(100*height/side), code];
}

// Mẫu đặc trưng của từng chữ trong hai ảnh. Không lưu ảnh màn hình.
// Có thể bổ sung mẫu trong phiên từ ô chữ mà Trợ năng đọc rõ.
var MAU_CHU = {
  "ư": [[25,26,"571006737589202996988820299984882029996189201897108820069300882006930089302994007962699400598899971028999898100274227400"],[26,28,"571006836789200796988820069995882006998389200797208820069300883006950089601898105961599710498889971028999898100156216610"],[26,28,"485003734759600796888960069997896006998389600798208960069710696005971059601798104972599710389889971005999899300133216720"]],
  "a": [[22,28,"013777877106999999932889779893398511589359920029937982002893798200489379920089933985138893288978989306999999950135744784"]],
  "n": [[21,29,"585134431089989999508999999982899844899489961049978993002898899300069889930006988993000698899300069849920006971630000361"],[21,29,"165014431079978999618999999993599964899639982039983997101798399300069839930006983993000698399300069839930006983861000375"],[21,29,"585136631089989999618999999993899844899489961049978993002898899300069889930006988993000698899300069879920006971430000361"]],
  "ợ": [[25,35,"026888417717998997984983169995696002895089400179308970017930599314992017997996000388986100001384000000059510000005850000"]],
  "L": [[19,39,"779400000099950000008894000000889400000099940000008881000000888000000099900000008880000000888222222199989989865697887963"]],
  "g": [[21,42,"003688752026998899827984115993896000399389600039937984115993389988999602688889980001113898000000069812200039986876536884"],[22,39,"003688852006899999813985225893797100289389710028936982002893398855889303799999930015554893000000289300000028961321002784"]],
  "m": [[35,28,"247723772089999999718988998882882388249599119602968811850068881185005899119600698811850058881185005868119600695501630055"]],
  "ặ": [[21,46,"048611684005898887300137996530168999999369843479938960003993896000399389600179945997679997035777578600037731100002662000"]],
  "h": [[21,42,"784000000089600000008960000000896111100089878886208998888982899411499689930039988993003998699300399839930039982772002773"]],
  "C": [[28,39,"001368875302799999971798422221498300000069600000008940000000894000000069500000004971000011289621257605999899840036875310"]],
  "đ": [[25,42,"000001760000344698420189999997003667996200368899300499889930389412893049700179307970017930698214893028987899300368876820"]],
  "ờ": [[25,40,"005620000000697300000016881000002355102204999963883894479997795003896189200179308960018930489525881016998983000156752000"]]
};

function soMau(f) {
  var best = 1e6, next = 1e6, letter = "";
  for (var ch in MAU_CHU) {
    if (!Object.prototype.hasOwnProperty.call(MAU_CHU, ch)) continue;
    var samples = MAU_CHU[ch], score = 1e6;
    for (var i = 0; i < samples.length; i++) {
      var q = samples[i], dx = f[0]-q[0], dy = f[1]-q[1];
      var size = (dx*dx + dy*dy) * 0.12;
      if (size > 8) continue;
      var sum = 0;
      for (var j = 0; j < f[2].length; j++) {
        var d = f[2].charCodeAt(j) - q[2].charCodeAt(j);
        sum += d*d;
      }
      score = Math.min(score, size + sum/120);
    }
    if (score < best) { next = best; best = score; letter = ch; }
    else if (score < next) next = score;
  }
  return best < 5 && next - best > 3 ? letter : "";
}

function chuGanO(o, tiles) {
  var ch = "";
  for (var j = 0; j < tiles.length; j++) {
    var t = tiles[j];
    if (Math.abs(t.cx-o.cx) > o.h*0.42 || Math.abs(t.cy-o.cy) > o.h*0.42 ||
        !/^[a-z]$/.test(boDau(t.ch.toLowerCase()))) continue;
    if (ch && t.ch !== ch) return "";
    ch = t.ch;
  }
  return ch;
}

function ganChuVaoO(cells, acc, parsed) {
  if (!cells.length) return null;
  var tiles = [], unknown = 0;
  for (var i = 0; i < cells.length; i++) {
    var cell = cells[i], ch = chuGanO(cell, acc.singleTiles);
    if (ch) {
      var samples = MAU_CHU[ch] || (MAU_CHU[ch] = []);
      if (samples.length < 4 && soMau(cell.f) !== ch) samples.push(cell.f);
    } else {
      ch = soMau(cell.f);
      if (!ch && parsed) ch = chuGanO(cell, parsed.singleTiles);
    }
    if (!ch) unknown++;
    tiles.push({ ch: ch || "?", cx: cell.cx, cy: cell.cy, h: cell.h });
  }
  if (unknown) {
    if (!parsed || unknown > 3 || tiles.length - unknown < 4) return null;
    return { items: parsed.items, singleTiles: tiles, fromTiles: true, missing: unknown };
  }
  return { items: parsed ? parsed.items : [], singleTiles: tiles, fromTiles: true };
}

// Thiếu nét: lấy từ cùng chiều dài, kiểm tra đủ số lần xuất hiện từng chữ.
// Các kết quả này chỉ để chọn bằng tay. Không thử tự điền từ suy đoán.
var incompleteCache = null;
function goiYThieuChu(tiles) {
  var raw = tiles.map(function(t) { return t.ch; }).join("");
  var known = sapXepKyTu(raw);
  var key = "GHEP_CHU|partial:" + tiles.length + ":" + known;
  if (!incompleteCache || incompleteCache.key !== key || incompleteCache.size !== DICT.length) {
    var pool = LEN_BUCKET["T:" + tiles.length] || [], answers = [];
    for (var i = 0; i < pool.length && answers.length < 3; i++) {
      var word = pool[i].sortedTone, k = 0;
      for (var j = 0; j < word.length && k < known.length; j++) {
        if (word.charAt(j) === known.charAt(k)) k++;
      }
      if (k === known.length) answers.push(pool[i].word);
    }
    incompleteCache = { key: key, size: DICT.length, words: answers };
  }
  return { mode: "GHEP_CHU", sig: key, questionKey: key, shouldAutoFill: false,
    cands: incompleteCache.words, detected: "🧩 Ghép chữ: " + raw.split("").join(" "),
    status: "Có ô chưa rõ • Chạm đáp án để chọn" };
}

function nhanChu(img) {
  // AutoJs6 trả OcrResult[] (label và bounds). Giữ đường đọc của các bản khác.
  var readers = [
    function() { if (typeof ocr !== "undefined" && ocr.detect) return ocr.detect(img); },
    function() { if (typeof $ocr !== "undefined" && $ocr.detect) return $ocr.detect(img); },
    function() { if (typeof gmlkit !== "undefined" && gmlkit.ocr) return gmlkit.ocr(img, "latin"); },
    function() { if (typeof gmlkit !== "undefined" && gmlkit.ocr) return gmlkit.ocr(img); },
    function() { if (typeof paddle !== "undefined" && paddle.ocr) return paddle.ocr(img); },
    function() { if (typeof ocr !== "undefined" && ocr.mlkit) return ocr.mlkit.detect(img); },
    function() { if (typeof ocr !== "undefined" && ocr.paddle) return ocr.paddle.detect(img); },
    function() { if (typeof ocr !== "undefined" && ocr.rapid) return ocr.rapid.detect(img); }
  ];
  var ran = false;
  for (var r = 0; r < readers.length; r++) {
    try {
      var raw = readers[r]();
      if (!raw) continue;
      ran = true;
      var blocks = [];
      if (typeof raw.length === "number") {
        for (var i = 0; i < raw.length; i++) pushOcrObj(raw[i], blocks);
      } else pushOcrObj(raw, blocks);
      if (blocks.length) return blocks;
      // Nếu kết quả trống, tiếp tục thử bộ nhận diện khác.
    } catch (e) { lastError = "OCR: " + String(e); }
  }
  return ran ? [] : null;
}

function docOCR(acc) {
  if (!screenCaptureOn || ocrMode === "off") return null;
  var img = null;
  try {
    var overlay = null;
    try { overlay = { x: floatWin.getX(), y: floatWin.getY(), w: floatWin.getWidth(), h: floatWin.getHeight() }; } catch (eOverlay) {}
    var capturedAt = Date.now();
    img = typeof captureScreen === "function" ? captureScreen() : images.captureScreen();
    if (!img) throw new Error("Mất phiên chụp");
    var cells = [], parsed = null;
    var puzzle = laManGhep(acc);
    if (puzzle && !lyDoChanManHinh(acc.items, acc.editBoxInfo)) {
      try {
        cells = layOChu(img, acc);
        parsed = ganChuVaoO(cells, acc, null);
      } catch (errCells) { lastError = "Đọc ô: " + String(errCells); }
    }
    var blocks = null;
    if (!parsed && Date.now() >= nextOcrAt) {
      blocks = nhanChu(img);
      if (!blocks) nextOcrAt = Date.now() + 8000;
    }
    if (!parsed && !blocks && cells.length) {
      parsed = ganChuVaoO(cells, acc, {items:[],singleTiles:[]});
    }
    if (!parsed && !blocks) {
      captureError = "Không chạy được OCR. Kiểm tra plugin OCR";
      if (puzzle) captureError = cells.length ? "Còn ô chưa rõ • Thử lại OCR" : "Chưa đọc được ô • Kiểm tra plugin OCR";
      hienQuyen("Thử lại OCR");
      return null;
    }
    if (!parsed) {
      parsed = blocksToItems(blocks, overlay);
      if (cells.length && !lyDoChanManHinh(parsed.items, acc.editBoxInfo)) {
        parsed = ganChuVaoO(cells, acc, parsed) || parsed;
      }
    }
    parsed.capturedAt = capturedAt;
    if (!puzzle) boSungMauVaTu(img, parsed, acc);
    captureError = "";
    if (ocrMode !== "off") hienQuyen(parsed.missing ? "Thử lại OCR" : (parsed.fromTiles ? "Đọc ô trực tiếp" : "Đã cấp quyền"));
    return parsed;
  } catch (e) {
    lastError = "OCR: " + ((e && e.message) || e);
    if (!img) {
      screenCaptureOn = false;
      captureError = "Không chụp được màn hình";
      hienQuyen("Xin lại quyền");
    } else captureError = "Không đọc được ảnh OCR";
    return null;
  } finally {
    try { if (img && img.recycle) img.recycle(); } catch (eR) {}
  }
}

// Khi OCR tách hai tiếng của thẻ lớn thành hai khối, ghép chúng theo
// hàng và đối chiếu với tiếng đã có sẵn trong ô nhập của noitu.fun.
function boSungTheNoi(items, acc) {
  var hasBadge = items.some(function(it) { return nhanCheDo(it.text) === "NOI_TU"; });
  if (!acc.gamePage && !hasBadge) return;
  var edits = acc.edits || [];
  for (var i = 0; i < edits.length; i++) {
    var n = edits[i];
    if (!dangNhap(n) || !laOEditTextGame(n)) continue;
    var seed = String(n.text() || "").trim().toLowerCase();
    if (!/^[a-z]{1,8}$/.test(boDau(seed)) || !FIRST_SYL_MAP[seed]) continue;
    var top = n.bounds().top;
    if (trungTiengCuoi(items, top, seed)) return;
    var large = items.filter(function(it) {
      return it.cy > device.height * 0.16 && it.cy < top - 10 && it.h >= device.width * 0.052 &&
        /^[a-z]+( [a-z]+)?$/.test(chuanHoaUi(it.text)) && !laNhanDieuHuong(it.text.toLowerCase());
    }).sort(function(a,b) { return a.cx - b.cx; });
    for (var j = 0; j < large.length; j++) {
      var a = large[j], b = large[j+1], phrase = a.text.trim().toLowerCase();
      if (phrase.indexOf(" ") < 0 && b && Math.abs(a.cy - b.cy) <= Math.min(a.h, b.h) * 0.45 &&
          b.cx - a.cx < (b.w + a.w) * 0.5 + device.width * 0.10) phrase += " " + b.text.trim().toLowerCase();
      if (laNhanDieuHuong(phrase) || !/^[a-z]+ [a-z]+$/.test(boDau(phrase))) continue;
      var words = phrase.split(" "), tail = boDau(words[1]), correct = boDau(seed);
      if (tail.length !== correct.length) continue;
      var diff = 0;
      for (var k = 0; k < tail.length; k++) if (tail[k] !== correct[k]) diff++;
      if (diff === 0 || (diff === 1 && correct.length >= 4 && tail === words[1])) {
        items.push({ text: words[0] + " " + seed, cy: a.cy, cx: a.cx, node: null });
        return;
      }
    }
  }
}

function docDeTuAnh(data, acc) {
  var items = data.items.slice();
  var hasMode = false, field = null, seed = "";
  // Ghép nhãn Trợ năng với phần đề OCR đọc được, tránh chép trùng hàng chữ.
  acc.items.forEach(function(it) {
    if (nhanCheDo(it.text) && !items.some(function(x) { return nhanCheDo(x.text) === nhanCheDo(it.text); })) items.push(it);
  });
  if (lyDoChanManHinh(items, acc.editBoxInfo)) return null;
  boSungTheNoi(items, acc);
  var nodeInfo = acc.editBoxInfo || chonOEditTextGame(acc.edits || [], items, acc.gamePage);
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (nhanCheDo(it.text)) hasMode = true;
    if (laNhanOGame(it.text) && it.cy > device.height * 0.20) {
      field = { top: it.cy - (it.h || 30) / 2, hint: it.text.toLowerCase() };
    }
  }
  // Nếu chỉ có ảnh, tìm tiếng được game điền trước ở dưới từ gốc.
  if (!nodeInfo && !field) {
    for (var f = 0; f < items.length; f++) {
      var val = items[f].text.toLowerCase().trim();
      if (items[f].cy > device.height * 0.25 && trungTiengCuoi(items, items[f].cy, val)) {
        seed = val;
        field = { top: items[f].cy - (items[f].h || 30) / 2, hint: "" };
        break;
      }
    }
  }
  if (!nodeInfo && !field && !hasMode) return null;
  var info = nodeInfo || { preview: true, top: field ? field.top : device.height * 0.72,
    val: seed, hint: field ? field.hint : "" };
  var tileData = data.singleTiles;
  if (laManGhep(acc) && !data.fromTiles) tileData = acc.singleTiles.concat(tileData);
  var res = data.missing ? goiYThieuChu(tileData) : phanTichManHinhV5(items, tileData, info);
  if (!res || res.mode === "CHINH_TA") return null;
  res.input = nodeInfo;
  res.copyOnly = !nodeInfo;
  if (!nodeInfo) {
    res.shouldAutoFill = false;
    if (res.cands.length) res.status = "Chưa thấy ô nhập • Chạm từ để sao chép";
  }
  return res;
}

function coTheTuDien(res, input) {
  if (res.mode === "CHINH_TA") return true;
  if (!input || !input.node) return false;
  var val = input.val.trim().toLowerCase();
  return !val || (res.mode === "NOI_TU" && val === res.promptKey.split(" ")[1]);
}

function khoaKhungHinh(acc) {
  // Bỏ đồng hồ số và giá trị ô nhập; giữ nội dung đề / gợi ý để loại ảnh cũ.
  var words = acc.items.filter(function(it) {
    return /[a-zà-ỹ]/i.test(it.text) && !laChuBangNoi(it.text);
  }).map(function(it) { return String(it.text).toLowerCase().trim(); }).sort();
  var tiles = acc.singleTiles.map(function(t) { return t.ch + ":" + Math.round(t.cy / 10); }).sort();
  var input = acc.editBoxInfo;
  return (acc.gamePage ? "noitu:" : "") + words.join("|") + "#" + tiles.join("|") + "#" +
    (input ? input.top + ":" + input.bottom + ":" + input.hint : "");
}

function xinOCRNen(acc) {
  var gap = acc.editBoxInfo || (acc.edits && acc.edits.length) ? 320 : 900;
  if (!screenCaptureOn || ocrBusy || ocrMode === "off" || Date.now() - lastOcrAt < gap) return;
  if (Date.now() < nextOcrAt && !laManGhep(acc)) return;
  ocrBusy = true;
  lastOcrAt = Date.now();
  var at = lastOcrAt, epoch = screenEpoch, anchor = khoaKhungHinh(acc);
  threads.start(function() {
    try {
      var parsed = docOCR(acc);
      if (parsed && epoch === screenEpoch && ocrMode !== "off") {
        ocrPending = { data: parsed, at: parsed.capturedAt || at, epoch: epoch, anchor: anchor };
      }
    } catch (e) { lastError = "OCR: " + e; }
    finally { ocrBusy = false; }
  });
}

function ketQuaManh(res) {
  return !!(res && res.shouldAutoFill && res.cands && res.cands.length);
}

function xoaGoiY(reason, invalidate, keepQuestion) {
  lastRender = "";
  if (invalidate) {
    if (!pauseReason || roundState.key) screenEpoch++;
    if (!keepQuestion) roundState = { key: "", seenAt: 0, observations: 0, observationId: "", attempted: false };
    ocrLatest = null;
    ocrPending = null;
  }
  latestResult = null;
  currentCandidates = [];
  var notice = captureError && ocrMode !== "off" ? captureError :
    "⏳ Chờ đề và ô nhập / nút đáp án hợp lệ";
  if (pauseReason === reason + "|" + notice) return;
  pauseReason = reason + "|" + notice;
  ui.run(function() {
    floatWin.txtDetected.setText("⏸ " + reason);
    floatWin.txtStatus.setText(notice);
    floatWin.btnCand0.setText("—");
    floatWin.btnCand1.setText("");
    floatWin.btnCand2.setText("");
  });
}

function apDungKetQua(res) {
  if (!res) return;
  pauseReason = "";
  latestResult = res;
  currentCandidates = res.cands || [];
  var now = Date.now();
  var proposal = res.questionKey + "|" + (res.cands[0] || "") + "|" + res.shouldAutoFill;
  if (roundState.key !== res.questionKey) {
    roundState = { key: res.questionKey, proposal: proposal, seenAt: now, observations: 1, observationId: res.observationId, attempted: false };
  } else if (roundState.proposal !== proposal) {
    roundState.proposal = proposal;
    roundState.seenAt = now;
    roundState.observations = 1;
    roundState.observationId = res.observationId;
  } else if (roundState.observationId !== res.observationId) {
    roundState.observations++;
    roundState.observationId = res.observationId;
  }
  // Khi đúng tiếng đầu đã có sẵn, luồng thực thi đọc lại đề ngay,
  // không đợi thêm một nhịp. Câu chưa có tiếng đầu vẫn cần hai lượt.
  var stable = res.fastChain || (roundState.observations >= 2 &&
    now - roundState.seenAt >= (res.mode === "NOI_TU" ? 85 : 300));
  var render = proposal + "|" + res.detected + "|" + res.status + "|" + res.cands.join(",") + "|" + stable + "|" + roundState.attempted;
  if (lastRender !== render) ui.run(function() {
    lastRender = render;
    floatWin.txtDetected.setText(res.detected);
    var status = roundState.attempted ? "⏳ Đã thử điền câu này; chạm gợi ý nếu muốn đổi" :
      (!stable && res.shouldAutoFill ? "⏳ Đang xác nhận đề ổn định..." : res.status);
    floatWin.txtStatus.setText(status);
    floatWin.btnCand0.setText(currentCandidates[0] ? ("1. " + currentCandidates[0].toUpperCase()) : "—");
    floatWin.btnCand1.setText(currentCandidates[1] ? ("2. " + currentCandidates[1].toUpperCase()) : "");
    floatWin.btnCand2.setText(currentCandidates[2] ? ("3. " + currentCandidates[2].toUpperCase()) : "");
  });
  if (autoFillEnabled && stable && !roundState.attempted && res.shouldAutoFill && currentCandidates[0]) {
    thucThiDienHoacChamV5(currentCandidates[0], res.sig);
  }
}

function quetMotLan() {
  if (isWorkerBusy) return;
  try {
    var acc = docAccessibility();
    var reason = lyDoChanManHinh(acc.items, acc.editBoxInfo);
    if (reason) { xoaGoiY(reason, true); return; }
    var res = phanTichManHinhV5(acc.items, acc.singleTiles, acc.editBoxInfo);
    if (res) { res.source = "accessibility"; res.observedAt = Date.now(); res.observationId = "a:" + res.observedAt; }
    var canOcr = ocrMode === "on" || (ocrMode === "auto" && !ketQuaManh(res));
    if (ocrPending) { ocrLatest = ocrPending; ocrPending = null; }
    if (ocrLatest && ocrMode !== "off") {
      var o = ocrLatest;
      if (o.epoch !== screenEpoch || Date.now() - o.at > OCR_MAX_AGE_MS || o.anchor !== khoaKhungHinh(acc)) {
        ocrLatest = null;
      } else {
        var blocked = lyDoChanManHinh(o.data.items, acc.editBoxInfo);
        if (blocked) { xoaGoiY(blocked, true); return; }
        var resO = docDeTuAnh(o.data, acc);
        if (resO && !ketQuaManh(res) && (resO.shouldAutoFill || !res || !res.cands.length)) {
          resO.detected = (o.data.fromTiles ? "▦ " : "👁 ") + resO.detected;
          resO.source = "ocr";
          resO.observedAt = o.at;
          resO.observationId = "o:" + o.at;
          res = resO;
        }
      }
    }
    if (res && res.cands.length) {
      var field = res.input || acc.editBoxInfo;
      res.fastChain = !!(res.mode === "NOI_TU" && field && field.node && dangNhap(field.node) &&
        field.val && field.val.toLowerCase() === res.promptKey.split(" ")[1] && res.shouldAutoFill);
      if (res.shouldAutoFill && !coTheTuDien(res, res.input || acc.editBoxInfo)) {
        res.shouldAutoFill = false;
        res.status = "Ô đã có chữ • Chạm gợi ý nếu muốn đổi";
      }
      apDungKetQua(res);
    } else {
      // Không xóa ảnh đang xử lý khi Trợ năng bỏ sót ô nhập.
      xoaGoiY(res ? res.detected : "Đang tìm đề và ô nhập", false);
    }
    if (canOcr && !isWorkerBusy && !(roundState.attempted && res && res.questionKey === roundState.key &&
        acc.editBoxInfo && acc.editBoxInfo.val && ocrMode === "auto")) xinOCRNen(acc);
  } catch (e) {
    lastError = (e && e.message) ? e.message : String(e);
    xoaGoiY("Chưa đọc được màn hình", true);
  }
}

xinQuyenNen(false);
setInterval(quetMotLan, SCAN_MS);
