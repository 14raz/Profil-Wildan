function showHome() {
    document.getElementById("konten").innerHTML = `
        <div style="margin-left: 50px; font-size: 22px; line-height: 1.6;">
            <h2>Welcome!</h2>


            <p>
                Website ini saya bangun untuk memperkenalkan diri, membagikan hobi yang saya
                gemari, serta berbagi hal-hal yang menarik bagi saya.
                Selain itu, situs ini juga menjadi media latihan untuk meningkatkan keterampilan saya
                dalam pemrograman web dan teknologi informasi.
            </p>

            <p style="margin-top: 20px; font-style: italic; color: #555;">
                "You can be mad as a mad dog at the way things went. 
                You can swear and cursed fates.
                But when it comes to the end, you have to let go."
            </p>
        </div>

        `;
}

function showProfil() {
    document.getElementById("konten").innerHTML = `
        <div style="text-align: center;">
            <h2>Profil Saya</h2>
        </div>
        <div style="margin-top: 30px; text-align: center;">
            <img src="foto.jpeg"
                alt="Foto Profil"
                style="width: 300px; height: 300px; border-radius: 50%; object-fit: cover; border: 4px solid black;">
        </div>

        <p><b>Nama  :</b> Wildan faiz</p>
        <p><b>Tempat/Tanggal Lahir  :</b> Medan/10 Agustus 2006</p>
        <p><b>Agama :</b> Islam</p>
        <p><b>Alamat   :</b> Jalan Bambu.IV, No.14, Kota Medan, Sumatera Utara</p>
        <p><b>No Wa    :</b> 082286458063</p>
        <p><b>Email :</b> wildanfaiz1234@gmail.com</p>
        
    `;
}

function showGames() {
    document.getElementById("konten").innerHTML = `
       <div style="text-align: center;">
            <h2>Top Games</h2>
       </div>

       <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="game1.jpeg"
                style="width:300px; height:300px; object-fit:cover; border-radius:15px;"
            >

            <h3>1. Hogwarts Legacy</h3>
       </div>

       <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="game2.jpeg"
                style="width:300px; height:370px; object-fit:cover; border-radius:15px;"
            >

            <h3>2. Sand Land</h3>
       </div>

       <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="game3.jpeg"
                style="width:300px; height:470px; object-fit:cover; border-radius:15px;"
            >

            <h3>3. Batman : Arkham Knight</h3>
       </div>

       <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="game4.jpeg"
                style="width:300px; height:300px; object-fit:cover; border-radius:15px;"
            >

            <h3>4. Assassin Creed</h3>
       </div>

       <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="game5.jpeg"
                style="width:300px; height:300px; object-fit:cover; border-radius:15px;"
            >

            <h3>5. Ghost of Tsushima</h3>
       </div>
    `;  
}

function showSongs() {
    document.getElementById("konten").innerHTML = `
        <div style="text-align: center;">
            <h2>Fav Songs</h2>
        </div>

        <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="song1.jpeg"
                style="width:250px; height:250px; object-fit:cover; border-radius:15px;"
            >

            <h3>1. The Neighbourhood - Reflection</h3>
        </div>
        
        <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="song2.jpeg"
                style="width:250px; height:250px; object-fit:cover; border-radius:15px;"
            >

            <h3>2. Neckdeep - Part of me</h3>
        </div>

         <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="song3.jpeg"
                style="width:250px; height:250px; object-fit:cover; border-radius:15px;"
            >

            <h3>3. Linkin Park - Somewhere i Belong</h3>
        </div>

        <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="song4.jpeg"
                style="width:250px; height:250px; object-fit:cover; border-radius:15px;"
            >

            <h3>4. Bring Me The Horizon - Lost</h3>
        </div>

        <div style="
            display: flex;
            align-items: center;
            gap: 20px;
            margin-top: 20px;
        ">
            <img
                src="song5.jpeg"
                style="width:250px; height:250px; object-fit:cover; border-radius:15px;"
            >

            <h3>5. Tv girl - Loving Machine</h3>
        </div>
    `;
}