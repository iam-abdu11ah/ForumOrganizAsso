// le compte de démonstration (identifiants affichés sur la page de connexion) est public :
// il peut tout voir, poster et liker, mais pas modifier les comptes ni les rôles
function blockDemo(req, res, next) {
    if (req.session.isDemo) {
        res.status(403).json({
            status: 403,
            message: "This action is disabled for the demo account."
        });
        return;
    }
    next();
}

module.exports = blockDemo;
