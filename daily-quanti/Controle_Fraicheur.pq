// Controle_Fraicheur — garde-fou : si l'export du jour manque,
// le rafraîchissement échoue franchement au lieu d'afficher la veille.
let
    Donnees      = Export_Daily,
    Aujourdhui   = Date.From(DateTime.LocalNow()),
    DerniereDate = List.Max(Donnees[Date]),
    AFrais       = DerniereDate >= Date.AddDays(Aujourdhui, -1),
    Resultat     = if AFrais then Donnees
                   else error Error.Record(
                        "Export périmé",
                        "Le dernier export date du "
                            & Date.ToText(DerniereDate, "dd/MM/yyyy")
                            & ". Vérifier le dépôt du SI.",
                        DerniereDate)
in
    Resultat
