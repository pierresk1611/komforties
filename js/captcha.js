// JavaScript Document
var form_validate=true;
var act_form_id='';
function recaptcha_generate(form_id)
{
	/*TEST*/
	//validate_form(form_id);
	//return false;
	//return true;

	if (form_validate)
	{
		if (validate_form(form_id))//(true)//
		{
			grecaptcha.execute('6LeoPZ0rAAAAAIMBUJYDCprsUo3F0CYknqc7E3ZT', {action: 'submit'}).then(function(token) {
				form_validate=false;
				$('#'+act_form_id+' input[name="recaptcha"]').val(token);
				$('#'+act_form_id).submit();
			});
		}
		act_form_id=form_id;
		return false;
	}
	return true;
}