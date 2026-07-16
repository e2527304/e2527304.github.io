let number = 0;

function showSpot() {

    const name = document.querySelector("#name");
    const photo = document.querySelector("#photo");
    const text = document.querySelector("#text");

    if (number === 0) {

        name.textContent = "浅草寺";
        photo.src = "https://blog-static.kkday.com/ja/blog/wp-content/uploads/pixta_80323945_M.jpg";
        photo.alt = "浅草寺";
        text.textContent = "東京最古のお寺として有名です。雷門や仲見世通りでは食べ歩きも楽しめます。";

    } else if (number === 1) {

        name.textContent = "渋谷スクランブル交差点";
        photo.src = "https://www.islands.com/img/gallery/the-best-place-to-see-tokyos-iconic-shibuya-crossing-from-above-without-spending-a-yen/intro-1744444625.jpg";
        photo.alt = "渋谷";
        text.textContent = "世界中から観光客が訪れる東京を代表するスポットです。夜景も人気があります。";

    } else if (number === 2) {

        name.textContent = "東京タワー";
        photo.src = "https://thfvnext.bing.com/th/id/OIP.UApB4ZBY-XbfGpUcf1-RwAHaHa?r=0&o=7&cb=thfvnextfalcon4&pid=ImgDetMain";
        photo.alt = "東京タワー";
        text.textContent = "赤と白の美しいデザインが特徴の東京のシンボルです。";

    } else if (number === 3) {

        name.textContent = "上野公園";
        photo.src = "https://travel.rakuten.co.jp/mytrip/sites/mytrip/files/styles/1cal_image/public/2023-09/ueno-zoo-guide-01.jpg?itok=hJEynN2N";
        photo.alt = "上野公園";
        text.textContent = "桜の名所として有名で、動物園や博物館もあります。";

    } else if (number === 4) {

        name.textContent = "お台場";
        photo.src = "https://live.staticflickr.com/2919/14626305192_ddffe8bebd_b.jpg";
        photo.alt = "お台場";
        text.textContent = "レインボーブリッジやショッピングモールが人気です。";

    } else if (number === 5) {

        name.textContent = "明治神宮";
        photo.src = "https://s3-ap-northeast-1.amazonaws.com/thegate/2021/04/12/16/29/48/meiji_jingu_shrine_main.jpg";
        photo.alt = "明治神宮";
        text.textContent = "原宿駅近くにある自然豊かな神社です。";

    } else {

        name.textContent = "東京スカイツリー";
        photo.src = "https://www.gotokyo.org/jp/spot/6/images/6_0099_20_1400x1100.jpg";
        photo.alt = "東京スカイツリー";
        text.textContent = "高さ634mを誇る日本一高い電波塔です。展望台からは東京の景色を一望できます。";

        number = -1;
    }

    number++;
}