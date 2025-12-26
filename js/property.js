$(document).ready(function () {
	
    var counter = 0;

    $("#addrow").on("click", function () {
		
        var newRow = $("<tr>");
        var cols = "";

        cols += '<td><input type="text" class="form-control" name="NOI' + counter + '"/></td>';
        cols += '<td><input type="text" class="form-control" name="TAXES' + counter + '"/></td>';
        cols += '<td><input type="text" class="form-control" name="GOI' + counter + '"/></td>';
	    cols += '<td><input type="text" class="form-control" name="INSURANCE' + counter + '"/></td>';

        cols += '<td><i type="button" class="ibtnDel btn btn-md color-red fa fa-trash"  value="Delete"></td>';
        newRow.append(cols);
        $("table.order-list").append(newRow);
        counter++;
    });



    $("table.order-list").on("click", ".ibtnDel", function (event) {
        $(this).closest("tr").remove();       
        counter -= 1;
    });


    //---------Add Photo javascript------//
    var photocounter = 0;

    $("#addphotorow").on("click", function () {

        var newphotoRow = $("<tr>");
        var photocols = "";

        photocols += '<td><input type="file" id="myFile" name="filename' + photocounter + '"/></td > ';

        photocols += '<td><i type="button" class="ibtnDel btn btn-md color-red fa fa-trash"  value="Delete"></td>';
        newphotoRow.append(photocols);
        $("table.photo-list").append(newphotoRow);
        photocounter++;
    });



    $("table.photo-list").on("click", ".ibtnDel", function (event) {
        $(this).closest("tr").remove();
        photocounter -= 1;
    });
    //---------Add Photo javascript------//

    //---------Add Document javascript------//

    var documentcounter = 0;

    $("#addDocumentrow").on("click", function () {

        var newdocumentRow = $("<tr>");
        var documentcols = "";

        documentcols += '<td><input type="text" class="form-control" name="Name' + documentcounter + '"/></td>';
        documentcols += '<td><input type="file" id="dcoument" name="document' + documentcounter + '"/></td>';

        documentcols += '<td><i type="button" class="ibtnDel btn btn-md color-red fa fa-trash"  value="Delete"></td>';
        newdocumentRow.append(documentcols);
        $("table.document-list").append(newdocumentRow);
        documentcounter++;
    });



    $("table.document-list").on("click", ".ibtnDel", function (event) {
        $(this).closest("tr").remove();
        documentcounter -= 1;
    });

    //---------Add Document javascript------//

});



function calculateRow(row) {
    var price = +row.find('input[name^="price"]').val();

}

function calculateGrandTotal() {
    var grandTotal = 0;
    $("table.order-list").find('input[name^="price"]').each(function () {
        grandTotal += +$(this).val();
    });
    $("#grandtotal").text(grandTotal.toFixed(2));
}