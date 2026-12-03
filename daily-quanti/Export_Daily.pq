// Export_Daily — récupère le dernier export quotidien déposé par le SI,
// le nettoie et tape les colonnes. C'est cette table que lit Power BI.
let
    Fichiers   = Folder.Files(DossierExport),
    Csv        = Table.SelectRows(Fichiers, each Text.Lower([Extension]) = ".csv"),
    Dernier    = Table.FirstN(Table.Sort(Csv, {{"Date modified", Order.Descending}}), 1),
    Brut       = Csv.Document(Dernier{0}[Content],
                    [Delimiter = ";", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    Entetes    = Table.PromoteHeaders(Brut, [PromoteAllScalars = true]),
    Noms       = Table.TransformColumnNames(Entetes, Text.Trim),
    Types      = Table.TransformColumnTypes(Noms, {
                    {"Date", type date},
                    {"Agence", type text},
                    {"Ventes", Int64.Type},
                    {"CA", type number}
                 }),
    Utile      = Table.SelectRows(Types, each [Date] <> null and [Agence] <> null)
in
    Utile
