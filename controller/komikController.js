const db_require('../models');

const komik = db.Komik;
const penulis = db.Penulis;
const genre = db.Genre;

async function getAll(req, res) {
    try {
        const komik = await komik.findAll({
            include: [
                {
                    model: penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: genre,
                    as: "genres",
                    through: { 
                        attributes: [] 
                }
            }
        ]
    }};

    return res.status(200).json(komik);

    } cacth (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function create(req, res) {
    try {
        const [
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            genre_ids
        ] = req.body;

        const penulis = await Penulis.findByPk(penulis_id);

        if (!penulis) {
            return res.status(404).json({
                message: "Penulis tidak ditemukan."
            });
        }

        const gambar = req.file
            ? req.file.filename
            : null;
        
        const komik = await Komik.create({
            judul,
            sinopsis,
            tahun_terbit,
            gambar,
            penulis_id
        });

        if (genre_ids && genre_ids.length > 0) {
            const genres = await Genre.findAll({
                where: {
                    id : genre_ids
                }
            });

            await komik.setGenre(genres);
        }

        const result = await Komik.findByPk(komik, id, {
            include: [
                {
                    model: Penulis,
                    as: "penulis"
                },
                {
                    model: Genre,
                    as: "genre",
                    through: {
                        attributes: []
                    }
                }
            ]
        })
    }
}

