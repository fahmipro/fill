var Store;
(()=>{
	var swal_dwndif_li_imagesrc = "data:image/png;base64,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";
	var cc_string = '{"91": "India", "213": "Algeria", "376": "Andorra", "244": "Angola", "1264": "Anguilla", "1268": "Antigua and Barbuda", "54": "Argentina", "374": "Armenia", "297": "Aruba", "61": "Australia", "43": "Austria", "994": "Azerbaijan", "1242": "Bahamas", "973": "Bahrain", "880": "Bangladesh", "1246": "Barbados", "375": "Belarus", "32": "Belgium", "501": "Belize", "229": "Benin", "1441": "Bermuda", "975": "Bhutan", "591": "Bolivia", "387": "Bosnia Herzegovina", "267": "Botswana", "55": "Brazil", "673": "Brunei", "359": "Bulgaria", "226": "Burkina Faso", "257": "Burundi", "855": "Cambodia", "237": "Cameroon", "238": "Cape Verde Islands", "1345": "Cayman Islands", "236": "Central African Republic", "56": "Chile", "86": "China", "57": "Colombia", "269": "Comoros", "242": "Congo", "682": "Cook Islands", "506": "Costa Rica", "385": "Croatia", "53": "Cuba", "90392": "Cyprus North", "357": "Cyprus South", "42": "Czech Republic", "45": "Denmark", "253": "Djibouti", "1809": "Dominica", "593": "Ecuador", "20": "Egypt", "503": "El Salvador", "240": "Equatorial Guinea", "291": "Eritrea", "372": "Estonia", "251": "Ethiopia", "500": "Falkland Islands", "298": "Faroe Islands", "679": "Fiji", "358": "Finland", "33": "France", "594": "French Guiana", "689": "French Polynesia", "241": "Gabon", "220": "Gambia", "7880": "Georgia", "49": "Germany", "233": "Ghana", "350": "Gibraltar", "30": "Greece", "299": "Greenland", "1473": "Grenada", "590": "Guadeloupe", "671": "Guam", "502": "Guatemala", "224": "Guinea", "245": "Guinea - Bissau", "592": "Guyana", "509": "Haiti", "504": "Honduras", "852": "Hong Kong", "36": "Hungary", "354": "Iceland", "62": "Indonesia", "98": "Iran", "964": "Iraq", "353": "Ireland", "972": "Israel", "39": "Italy", "1876": "Jamaica", "81": "Japan", "962": "Jordan", "254": "Kenya", "686": "Kiribati", "850": "Korea North", "82": "Korea South", "965": "Kuwait", "996": "Kyrgyzstan", "856": "Laos", "371": "Latvia", "961": "Lebanon", "266": "Lesotho", "231": "Liberia", "218": "Libya", "417": "Liechtenstein", "370": "Lithuania", "352": "Luxembourg", "853": "Macao", "389": "Macedonia", "261": "Madagascar", "265": "Malawi", "60": "Malaysia", "960": "Maldives", "223": "Mali", "356": "Malta", "692": "Marshall Islands", "596": "Martinique", "222": "Mauritania", "52": "Mexico", "691": "Micronesia", "373": "Moldova", "377": "Monaco", "976": "Mongolia", "1664": "Montserrat", "212": "Morocco", "258": "Mozambique", "95": "Myanmar", "264": "Namibia", "674": "Nauru", "977": "Nepal", "31": "Netherlands", "687": "New Caledonia", "64": "New Zealand", "505": "Nicaragua", "227": "Niger", "234": "Nigeria", "683": "Niue", "672": "Norfolk Islands", "670": "Northern Marianas", "47": "Norway", "968": "Oman", "92": "Pakistan", "680": "Palau", "507": "Panama", "675": "Papua New Guinea", "595": "Paraguay", "51": "Peru", "63": "Philippines", "48": "Poland", "351": "Portugal", "1787": "Puerto Rico", "974": "Qatar", "262": "Reunion", "40": "Romania", "7": "Russia", "250": "Rwanda", "378": "San Marino", "239": "Sao Tome and Principe", "966": "Saudi Arabia", "221": "Senegal", "381": "Serbia", "248": "Seychelles", "232": "Sierra Leone", "65": "Singapore", "421": "Slovak Republic", "386": "Slovenia", "677": "Solomon Islands", "252": "Somalia", "27": "South Africa", "34": "Spain", "94": "Sri Lanka", "290": "St. Helena", "1869": "St. Kitts", "1758": "St. Lucia", "249": "Sudan", "597": "Suriname", "268": "Swaziland", "46": "Sweden", "41": "Switzerland", "963": "Syria", "886": "Taiwan", "66": "Thailand", "228": "Togo", "676": "Tonga", "1868": "Trinidad and Tobago", "216": "Tunisia", "90": "Turkey", "993": "Turkmenistan", "1649": "Turks and Caicos Islands", "688": "Tuvalu", "256": "Uganda", "44": "UK", "380": "Ukraine", "971": "United Arab Emirates", "598": "Uruguay", "1": "USA & Canada", "678": "Vanuatu", "379": "Vatican City", "58": "Venezuela", "84": "Vietnam", "681": "Wallis and Futuna", "969": "Yemen", "967": "Yemen", "260": "Zambia", "263": "Zimbabwe"}';
	var cc = JSON.parse(cc_string);
	

	var isCometOrAbove = false;
	var getWWebVersion = async function() {
        var version = await window.Debug.VERSION;
		isCometOrAbove = parseInt(version.split('.')?.[1]) >= 3000;
    }

	window.onload = function () {
		setTimeout(function () { 
			if (typeof module === 'object' && module.exports) {
				module.exports = moduleRaid;
			} else {
				window.mR = moduleRaid();
			}
			getStore();
		}, 5000);
	};

	var groupChoice;
	var typeChoice;
	var formValues = [];
	var gnameChoices;
	var labelChoices;
	var me;
	var params = {};


	var getModules = function (t) {
		var r = this;
		this.entrypoint = void 0,
		this.debug = void 0,
		this.strict = void 0,
		this.moduleID = Math.random().toString(36).substring(7),
		this.functionArguments = [[[0], [function(t, e, n) {
			r.modules = n.c,
			r.constructors = n.m,
			r.get = n
		}
		]], [[1e3], ((e = {})[this.moduleID] = function(t, e, n) {
			r.modules = n.c,
			r.constructors = n.m,
			r.get = n
		}
		,
		e), [[this.moduleID]]]],
		this.arrayArguments = [[[this.moduleID], {}, function(t) {
			Object.keys(t.m).forEach(function(e) {
				try {
					r.modules[e] = t(e)
				} catch (t) {
					r.log("[arrayArguments/1] Failed to require(" + e + ") with error:\n" + t + "\n" + t.stack)
				}
			}),
			r.get = t
		}
		], this.functionArguments[1]],
		this.modules = {},
		this.constructors = [],
		this.get = void 0;
		var e = {
			entrypoint: "webpackJsonp",
			debug: !1,
			strict: !1
		};
		"object" == typeof t && (e = a({}, e, t)),
		this.entrypoint = e.entrypoint,
		this.debug = e.debug,
		this.strict = e.strict,
		this.detectEntrypoint(),
		this.fillModules(),
		this.replaceGet(),
		this.setupPushEvent()
	}

	var r, r = (
		(r = getModules.prototype).log = function(t) {
			this.debug;
		},

		r.replaceGet = function() {
			var e = this;
			null === this.get && (this.get = function(t) {
				return e.modules[t]
			}
			)
		},

		r.detectEntrypoint = function() {
			if (null == window[this.entrypoint]) {
				if (this.strict)
					throw Error("Strict mode is enabled and entrypoint at window." + this.entrypoint + " couldn't be found. Please specify the correct one!");
				var t = Object.keys(window);
				if (1 < (t = t.filter(function(t) {
					return t.toLowerCase().includes("chunk") || t.toLowerCase().includes("webpack")
				}).filter(function(t) {
					return "function" == typeof window[t] || Array.isArray(window[t])
				})).length)
					throw Error("Multiple possible endpoints have been detected, please create a new moduleRaid instance with a specific one:\n" + t.join(", "));
				if (0 === t.length)
					throw Error("No Webpack JSONP entrypoints could be detected");
				this.log("Entrypoint has been detected at window." + t[0] + " and set for injection"),
				this.entrypoint = t[0]
			}
		},

		r.fillModules = function() {
			var r = this;
			if ("function" == typeof window[this.entrypoint] ? this.functionArguments.forEach(function(t, e) {
				try {
					var n;
					if (r.modules && 0 < Object.keys(r.modules).length)
						return;
					(n = window)[r.entrypoint].apply(n, t)
				} catch (t) {
					r.log("moduleRaid.functionArguments[" + e + "] failed:\n" + t + "\n" + t.stack)
				}
			}) : this.arrayArguments.forEach(function(t, e) {
				try {
					if (r.modules && 0 < Object.keys(r.modules).length)
						return;
					window[r.entrypoint].push(t)
				} catch (t) {
					r.log("Pushing moduleRaid.arrayArguments[" + e + "] into " + r.entrypoint + " failed:\n" + t + "\n" + t.stack)
				}
			}),
			this.modules && 0 == Object.keys(this.modules).length) {
				var t = !1
				  , e = 0;
				if ("function" != typeof window[this.entrypoint] || !window[this.entrypoint]([], [], [e]))
					throw Error("Unknown Webpack structure");
				for (; !t; )
					try {
						this.modules[e] = window[this.entrypoint]([], [], [e]),
						e++
					} catch (r) {
						t = !0
					}
			}
		}
	);

	var moduleRaid = function () {
		moduleRaid.mID  = Math.random().toString(36).substring(7);
		moduleRaid.mObj = {};
	  
		moduleRaid.isComet = parseInt(window.Debug?.VERSION?.split(".")?.[1]) >= 3000;
	  
		fillModuleArray = function() {
		  if (moduleRaid.isComet) {
				window.ErrorGuard.skipGuardGlobal(true);
				
				const moduleKeys = Object.keys(require("__debug").modulesMap);
				for (const moduleKey of moduleKeys) {
					try {
						const _module = require(moduleKey);
						if (_module) {
							let module = { ..._module };
							if (!module.hasOwnProperty('default')) {
								module.default = module;
							}
							
							moduleRaid.mObj[moduleKey] = module;
						}
					}
					catch (error) {}
				};
	  
				window.ErrorGuard.skipGuardGlobal(false);
			return;
		  }
	  
		  (window.webpackChunkbuild || window.webpackChunkwhatsapp_web_client).push([
			[moduleRaid.mID], {}, function(e) {
			  Object.keys(e.m).forEach(function(mod) {
				moduleRaid.mObj[mod] = e(mod);
			  })
			}
		  ]);
		}
		
		fillModuleArray();
	  
		get = function get (id) {
		  return moduleRaid.mObj[id]
		}
	  
		findModule = function findModule (query) {
		  results = [];
		  modules = Object.keys(moduleRaid.mObj);
	  
		  modules.forEach(function(mKey) {
			mod = moduleRaid.mObj[mKey];
	  
			if (typeof mod !== 'undefined') {
			  if (typeof query === 'string') {
				if (typeof mod.default === 'object') {
				  for (key in mod.default) {
					if (key == query) results.push(mod);
				  }
				}
	  
				for (key in mod) {
				  if (key == query) results.push(mod);
				}
			  } else if (typeof query === 'function') { 
				if (query(mod)) {
				  results.push(mod);
				}
			  } else {
				throw new TypeError('findModule can only find via string and function, ' + (typeof query) + ' was passed');
			  }
			}
		  })
	  
		  return results;
		}
	  
		return {
		  modules: moduleRaid.mObj,
		  constructors: moduleRaid.cArr,
		  findModule: findModule,
		  get: get
		}
	}

	var ExposeStore = ()=>{
		if (isCometOrAbove)
			ExposeStore();
		else
			ExposeLegacyStore();
	}

	var ExposeStore = ()=>{
		/**
		 * Helper function that compares between two WWeb versions. Its purpose is to help the developer to choose the correct code implementation depending on the comparison value and the WWeb version.
		 * @param {string} lOperand The left operand for the WWeb version string to compare with
		 * @param {string} operator The comparison operator
		 * @param {string} rOperand The right operand for the WWeb version string to compare with
		 * @returns {boolean} Boolean value that indicates the result of the comparison
		 */
		window.compareWwebVersions = (lOperand, operator, rOperand) => {
			if (!['>', '>=', '<', '<=', '='].includes(operator)) {
				throw new class _ extends Error {
					constructor(m) { super(m); this.name = 'CompareWwebVersionsError'; }
				}('Invalid comparison operator is provided');
	
			}
			if (typeof lOperand !== 'string' || typeof rOperand !== 'string') {
				throw new class _ extends Error {
					constructor(m) { super(m); this.name = 'CompareWwebVersionsError'; }
				}('A non-string WWeb version type is provided');
			}
	
			lOperand = lOperand.replace(/-beta$/, '');
			rOperand = rOperand.replace(/-beta$/, '');
	
			while (lOperand.length !== rOperand.length) {
				lOperand.length > rOperand.length
					? rOperand = rOperand.concat('0')
					: lOperand = lOperand.concat('0');
			}
	
			lOperand = Number(lOperand.replace(/\./g, ''));
			rOperand = Number(rOperand.replace(/\./g, ''));
	
			return (
				operator === '>' ? lOperand > rOperand :
					operator === '>=' ? lOperand >= rOperand :
						operator === '<' ? lOperand < rOperand :
							operator === '<=' ? lOperand <= rOperand :
								operator === '=' ? lOperand === rOperand :
									false
			);
		};
	
		Store = Object.assign({}, require('WAWebCollections'));
		Store.AppState = require('WAWebSocketModel').Socket;
		Store.BlockContact = require('WAWebBlockContactAction');
		Store.Conn = require('WAWebConnModel').Conn;
		Store.Cmd = require('WAWebCmd').Cmd;
		Store.DownloadManager = require('WAWebDownloadManager').downloadManager;
		Store.GroupQueryAndUpdate = require('WAWebGroupQueryJob').queryAndUpdateGroupMetadataById;
		Store.MediaPrep = require('WAWebPrepRawMedia');
		Store.MediaObject = require('WAWebMediaStorage');
		Store.MediaTypes = require('WAWebMmsMediaTypes');
		Store.MediaUpload = require('WAWebMediaMmsV4Upload');
		Store.MsgKey = require('WAWebMsgKey');
		Store.NumberInfo = require('WAPhoneUtils');
		Store.OpaqueData = require('WAWebMediaOpaqueData');
		Store.QueryProduct = require('WAWebBizProductCatalogBridge');
		Store.QueryOrder = require('WAWebBizOrderBridge');
		Store.SendClear = require('WAWebChatClearBridge');
		Store.SendDelete = require('WAWebDeleteChatAction');
		Store.SendMessage = require('WAWebSendMsgChatAction');
		Store.EditMessage = require('WAWebSendMessageEditAction');
		Store.SendSeen = require('WAWebUpdateUnreadChatAction');
		Store.User = require('WAWebUserPrefsMeUser');
		Store.ContactMethods = require('WAWebContactGetters');
		Store.UploadUtils = require('WAWebUploadManager');
		Store.UserConstructor = require('WAWebWid');
		Store.Validators = require('WALinkify');
		Store.VCard = require('WAWebFrontendVcardUtils');
		Store.WidFactory = require('WAWebWidFactory');
		Store.ProfilePic = require('WAWebContactProfilePicThumbBridge');
		Store.PresenceUtils = require('WAWebPresenceChatAction');
		Store.ChatState = require('WAWebChatStateBridge');
		Store.findCommonGroups = require('WAWebFindCommonGroupsContactAction').findCommonGroups;
		Store.StatusUtils = require('WAWebContactStatusBridge');
		Store.ConversationMsgs = require('WAWebChatLoadMessages');
		Store.sendReactionToMsg = require('WAWebSendReactionMsgAction').sendReactionToMsg;
		Store.createOrUpdateReactionsModule = require('WAWebDBCreateOrUpdateReactions');
		Store.EphemeralFields = require('WAWebGetEphemeralFieldsMsgActionsUtils');
		Store.MsgActionChecks = require('WAWebMsgActionCapability');
		Store.QuotedMsg = require('WAWebQuotedMsgModelUtils');
		Store.LinkPreview = require('WAWebLinkPreviewChatAction');
		Store.Socket = require('WADeprecatedSendIq');
		Store.SocketWap = require('WAWap');
		Store.SearchContext = require('WAWebChatMessageSearch').getSearchContext;
		Store.DrawerManager = require('WAWebDrawerManager').DrawerManager;
		Store.LidUtils = require('WAWebApiContact');
		Store.WidToJid = require('WAWebWidToJid');
		Store.JidToWid = require('WAWebJidToWid');
		Store.getMsgInfo = require('WAWebApiMessageInfoStore').queryMsgInfo;
		Store.pinUnpinMsg = require('WAWebSendPinMessageAction').sendPinInChatMsg;
		Store.QueryExist = require('WAWebQueryExistsJob').queryWidExists;
		Store.ReplyUtils = require('WAWebMsgReply');
		Store.Settings = require('WAWebUserPrefsGeneral');
		Store.BotSecret = require('WAWebBotMessageSecret');
		Store.BotProfiles = require('WAWebBotProfileCollection');
		Store.DeviceList = require('WAWebApiDeviceList');
		Store.HistorySync = require('WAWebSendNonMessageDataRequest');
		if (compareWwebVersions(Debug.VERSION, '>=', '2.3000.1014111620')) 
			Store.AddonReactionTable = require('WAWebAddonReactionTableMode').reactionTableMode;
		
		Store.ForwardUtils = {
			...require('WAWebForwardMessagesToChat')
		};

		Store.PinnedMsgUtils = {
			...require('WAWebPinInChatSchema')
		};
	
		Store.StickerTools = {
			...require('WAWebImageUtils'),
			...require('WAWebAddWebpMetadata')
		};
		Store.GroupUtils = {
			...require('WAWebGroupCreateJob'),
			...require('WAWebGroupModifyInfoJob'),
			...require('WAWebExitGroupAction'),
			...require('WAWebContactProfilePicThumbBridge')
		};
		Store.GroupParticipants = {
			...require('WAWebModifyParticipantsGroupAction'),
			...require('WASmaxGroupsAddParticipantsRPC')
		};
		Store.GroupInvite = {
			...require('WAWebGroupInviteJob'),
			...require('WAWebGroupQueryJob')
		};
		Store.GroupInviteV4 = {
			...require('WAWebGroupInviteV4Job'),
			...require('WAWebChatSendMessages')
		};
		Store.MembershipRequestUtils = {
			...require('WAWebApiMembershipApprovalRequestStore'),
			...require('WASmaxGroupsMembershipRequestsActionRPC')
		};
	
		if (!Store.Chat._find || !Store.Chat.findImpl) {
			Store.Chat._find = e => {
				const target = Store.Chat.get(e);
				return target ? Promise.resolve(target) : Promise.resolve({
					id: e
				});
			};
			Store.Chat.findImpl = Store.Chat._find;
		}
	
		/**
		 * Target options object description
		 * @typedef {Object} TargetOptions
		 * @property {string|number} module The target module
		 * @property {string} function The function name to get from a module
		 */
		/**
		 * Function to modify functions
		 * @param {TargetOptions} target Options specifying the target function to search for modifying
		 * @param {Function} callback Modified function
		 */
		window.injectToFunction = (target, callback) => {
			const module = window.require(target.module);
			const originalFunction = module[target.function];
			const modifiedFunction = (...args) => callback(originalFunction, ...args);
			module[target.function] = modifiedFunction;
		};
	
		window.injectToFunction({ module: 'WAWebBackendJobsCommon', function: 'mediaTypeFromProtobuf' }, (func, ...args) => { const [proto] = args; return proto.locationMessage ? null : func(...args); });
		window.injectToFunction({ module: 'WAWebE2EProtoUtils', function: 'typeAttributeFromProtobuf' }, (func, ...args) => { const [proto] = args; return proto.locationMessage || proto.groupInviteMessage ? 'text' : func(...args); });
	}

	var ExposeLegacyStore = ()=>{
		window.mR = new moduleRaid();

		const finders = [
			{
				version: '2.3000.0',
				Store: (window) => {
					const Store = Object.assign({}, window.mR.findModule((m) => (m.Call && m.Chat))[0]);
					Store.Call = window.mR.findModule((m) => (m && m.Call))[0].Call;
					Store.GroupMetadata = window.mR.findModule((m) => (m && m.GroupMetadata))[0].GroupMetadata;
					Store.MsgKey = window.mR.findModule((m) => (m && m.fromString))[0];
					Store.OpaqueData = window.mR.findModule((m) => (m && m.createFromData))[0];
					Store.UploadUtils = window.mR.findModule((m) => (m && m.encryptAndUpload))[0];
					Store.UserConstructor = window.mR.findModule((m) => (m && m.prototype && m.prototype.isServer && m.prototype.isUser))[0];
					return Store;
				}
			},
			{
				version: '2.1000.0',
				Store: (window) => {
					const Store = Object.assign({}, window.mR.findModule(m => m.default && m.default.Chat)[0].default);
					Store.Call = window.mR.findModule((module) => module.default && module.default.Call)[0].default.Call;
					Store.GroupMetadata = window.mR.findModule('GroupMetadata')[0].default.GroupMetadata;
					Store.MsgKey = window.mR.findModule((module) => module.default && module.default.fromString)[0].default;
					Store.OpaqueData = window.mR.findModule(module => module.default && module.default.createFromData)[0].default;
					Store.UploadUtils = window.mR.findModule((module) => (module.default && module.default.encryptAndUpload) ? module.default : null)[0].default;
					Store.UserConstructor = window.mR.findModule((module) => (module.default && module.default.prototype && module.default.prototype.isServer && module.default.prototype.isUser) ? module.default : null)[0].default;
					return Store;
				}

			}
		];
		const finder = finders.find(f => compareWwebVersions(window.Debug.VERSION, '>', f.version)) || finders[0];
		
		Store = finder.Store(window);
		Store.AppState = window.mR.findModule('Socket')[0].Socket;
		Store.Conn = window.mR.findModule('Conn')[0].Conn;
		Store.BlockContact = window.mR.findModule('blockContact')[0];
		Store.Cmd = window.mR.findModule('Cmd')[0].Cmd;
		Store.CryptoLib = window.mR.findModule('decryptE2EMedia')[0];
		Store.DownloadManager = window.mR.findModule('downloadManager')[0].downloadManager;
		Store.GroupMetadata.queryAndUpdate = window.mR.findModule('queryAndUpdateGroupMetadataById')[0].queryAndUpdateGroupMetadataById;
		Store.Label = window.mR.findModule('LabelCollection')[0].LabelCollection;
		Store.ContactCollection = window.mR.findModule('ContactCollection')[0].ContactCollection;
		Store.MediaPrep = window.mR.findModule('prepRawMedia')[0];
		Store.MediaObject = window.mR.findModule('getOrCreateMediaObject')[0];
		Store.NumberInfo = window.mR.findModule('formattedPhoneNumber')[0];
		Store.MediaTypes = window.mR.findModule('msgToMediaType')[0];
		Store.MediaUpload = window.mR.findModule('uploadMedia')[0];
		Store.QueryProduct = window.mR.findModule('queryProduct')[0];
		Store.QueryOrder = window.mR.findModule('queryOrder')[0];
		Store.SendClear = window.mR.findModule('sendClear')[0];
		Store.SendDelete = window.mR.findModule('sendDelete')[0];
		Store.SendMessage = window.mR.findModule('addAndSendMsgToChat')[0];
		Store.EditMessage = window.mR.findModule('addAndSendMessageEdit')[0];
		Store.SendSeen = window.mR.findModule('sendSeen')[0];
		Store.User = window.mR.findModule('getMaybeMeUser')[0];
		Store.ContactMethods = window.mR.findModule('getUserid')[0];
		Store.BusinessProfileCollection = window.mR.findModule('BusinessProfileCollection')[0].BusinessProfileCollection;
		Store.Validators = window.mR.findModule('findLinks')[0];
		Store.VCard = window.mR.findModule('vcardFromContactModel')[0];
		Store.WidFactory = window.mR.findModule('createWid')[0];
		Store.ProfilePic = window.mR.findModule('profilePicResync')[0];
		Store.PresenceUtils = window.mR.findModule('sendPresenceAvailable')[0];
		Store.ChatState = window.mR.findModule('sendChatStateComposing')[0];
		Store.findCommonGroups = window.mR.findModule('findCommonGroups')[0].findCommonGroups;
		Store.StatusUtils = window.mR.findModule('setMyStatus')[0];
		Store.ConversationMsgs = window.mR.findModule('loadEarlierMsgs')[0];
		Store.sendReactionToMsg = window.mR.findModule('sendReactionToMsg')[0].sendReactionToMsg;
		Store.createOrUpdateReactionsModule = window.mR.findModule('createOrUpdateReactions')[0];
		Store.EphemeralFields = window.mR.findModule('getEphemeralFields')[0];
		Store.MsgActionChecks = window.mR.findModule('canSenderRevokeMsg')[0];
		Store.QuotedMsg = window.mR.findModule('getQuotedMsgObj')[0];
		Store.LinkPreview = window.mR.findModule((m) => (m.getLinkPreview && !m.clearMsgGetterCacheFor && !m.getAck && !m.getVcard))[0];
		Store.Socket = window.mR.findModule('deprecatedSendIq')[0];
		Store.SocketWap = window.mR.findModule('wap')[0];
		Store.SearchContext = window.mR.findModule('getSearchContext')[0].getSearchContext;
		Store.DrawerManager = window.mR.findModule('DrawerManager')[0].DrawerManager;
		Store.LidUtils = window.mR.findModule('getCurrentLid')[0];
		Store.WidToJid = window.mR.findModule('widToUserJid')[0];
		Store.JidToWid = window.mR.findModule('userJidToUserWid')[0];
		Store.getMsgInfo = (window.mR.findModule('sendQueryMsgInfo')[0] || {}).sendQueryMsgInfo || window.mR.findModule('queryMsgInfo')[0].queryMsgInfo;
		Store.pinUnpinMsg = window.mR.findModule('sendPinInChatMsg')[0].sendPinInChatMsg;
		
		/* eslint-disable no-undef, no-cond-assign */
		Store.QueryExist = ((m = window.mR.findModule('queryExists')[0]) ? m.queryExists : window.mR.findModule('queryExist')[0].queryWidExists);
		Store.ReplyUtils = (m = window.mR.findModule('canReplyMsg')).length > 0 && m[0];
		/* eslint-enable no-undef, no-cond-assign */

		Store.Settings = {
			...window.mR.findModule('ChatlistPanelState')[0],
			setPushname: window.mR.findModule((m) => m.setPushname && !m.ChatlistPanelState)[0].setPushname
		};
		Store.StickerTools = {
			...window.mR.findModule('toWebpSticker')[0],
			...window.mR.findModule('addWebpMetadata')[0]
		};
		Store.GroupUtils = {
			...window.mR.findModule('createGroup')[0],
			...window.mR.findModule('setGroupDescription')[0],
			...window.mR.findModule('sendExitGroup')[0],
			...window.mR.findModule('sendSetPicture')[0]
		};
		Store.GroupParticipants = {
			...window.mR.findModule('promoteParticipants')[0],
			...window.mR.findModule('sendAddParticipantsRPC')[0]
		};
		Store.GroupInvite = {
			...window.mR.findModule('resetGroupInviteCode')[0],
			...window.mR.findModule('queryGroupInvite')[0]
		};
		Store.GroupInviteV4 = {
			...window.mR.findModule('queryGroupInviteV4')[0],
			...window.mR.findModule('sendGroupInviteMessage')[0]
		};
		Store.MembershipRequestUtils = {
			...window.mR.findModule('getMembershipApprovalRequests')[0],
			...window.mR.findModule('sendMembershipRequestsActionRPC')[0]
		};

		if (!Store.Chat._find) {
			Store.Chat._find = e => {
				const target = Store.Chat.get(e);
				return target ? Promise.resolve(target) : Promise.resolve({
					id: e
				});
			};
		}
		
		// eslint-disable-next-line no-undef
		if ((m = window.mR.findModule('ChatCollection')[0]) && m.ChatCollection && typeof m.ChatCollection.findImpl === 'undefined' && typeof m.ChatCollection._find !== 'undefined') m.ChatCollection.findImpl = m.ChatCollection._find;

		const _isMDBackend = window.mR.findModule('isMDBackend');
		if(_isMDBackend && _isMDBackend[0] && _isMDBackend[0].isMDBackend) {
			Store.MDBackend = _isMDBackend[0].isMDBackend();
		} else {
			Store.MDBackend = true;
		}

		const _features = window.mR.findModule('FEATURE_CHANGE_EVENT')[0];
		if(_features) {
			Store.Features = _features.LegacyPhoneFeatures;
		}

		/**
		 * Target options object description
		 * @typedef {Object} TargetOptions
		 * @property {string|number} module The name or a key of the target module to search
		 * @property {number} index The index value of the target module
		 * @property {string} function The function name to get from a module
		 */

		/**
		 * Function to modify functions
		 * @param {TargetOptions} target Options specifying the target function to search for modifying
		 * @param {Function} callback Modified function
		 */
		window.injectToFunction = (target, callback) => {
			const module = typeof target.module === 'string'
				? window.mR.findModule(target.module)
				: window.mR.modules[target.module];
			const originalFunction = module[target.index][target.function];
			const modifiedFunction = (...args) => callback(originalFunction, ...args);
			module[target.index][target.function] = modifiedFunction;
		};

		window.injectToFunction({ module: 'mediaTypeFromProtobuf', index: 0, function: 'mediaTypeFromProtobuf' }, (func, ...args) => { const [proto] = args; return proto.locationMessage ? null : func(...args); });
		window.injectToFunction({ module: 'typeAttributeFromProtobuf', index: 0, function: 'typeAttributeFromProtobuf' }, (func, ...args) => { const [proto] = args; return proto.locationMessage || proto.groupInviteMessage ? 'text' : func(...args); });
	};

	var compareWwebVersions = (lOperand, operator, rOperand) => {
		if (!['>', '>=', '<', '<=', '='].includes(operator)) {
			throw new class _ extends Error {
				constructor(m) { super(m); this.name = 'CompareWwebVersionsError'; }
			}('Invalid comparison operator is provided');

		}
		if (typeof lOperand !== 'string' || typeof rOperand !== 'string') {
			throw new class _ extends Error {
				constructor(m) { super(m); this.name = 'CompareWwebVersionsError'; }
			}('A non-string WWeb version type is provided');
		}

		lOperand = lOperand.replace(/-beta$/, '');
		rOperand = rOperand.replace(/-beta$/, '');

		while (lOperand.length !== rOperand.length) {
			lOperand.length > rOperand.length
				? rOperand = rOperand.concat('0')
				: lOperand = lOperand.concat('0');
		}

		lOperand = Number(lOperand.replace(/\./g, ''));
		rOperand = Number(rOperand.replace(/\./g, ''));

		return (
			operator === '>' ? lOperand > rOperand :
				operator === '>=' ? lOperand >= rOperand :
					operator === '<' ? lOperand < rOperand :
						operator === '<=' ? lOperand <= rOperand :
							operator === '=' ? lOperand === rOperand :
								false
		);
	};

	function getStore() {
		var n = 0;
		if (!Store || !Store.Chat) {
			var e = setInterval(function() {
			try {
				ExposeStore(moduleRaid);
			} catch(e) {
				console.log(e);
				// alert('Seems there is an issue, reachout to help: +91-9100916479');
			}
			if (n++ == 5 || (Store && Store.Chat && Store.Conn)) {
				clearInterval(e);
			}
			}, 1E3);
		}
	}

	var getChat = function(_id) {
		let result = null;
		Store.Chat.models.forEach(x => {
			if (x.hasOwnProperty("__x_id") && x.__x_id == _id) {
				result = x;
			}
		});

		return result;
	};

	var getContact = async function(_id) {
		return await getContact0(_id);
	}

	var getContact0 = async function(_id) {
		let contact;
		try {
			const wid = Store.WidFactory.createWid(_id);
			contact = await Store.Contact.find(wid);
			const bizProfile = await Store.BusinessProfile.fetchBizProfile(wid);
			bizProfile.profileOptions && (contact.businessProfile = bizProfile);
		} catch (e) {
			console.log('WADGP: Error while building contact');
		}
		return contact;
	}

	var getContactModel = contact => {
        let res = contact.serialize();
        res.isBusiness = contact.isBusiness === undefined ? false : contact.isBusiness;

        if (contact.businessProfile) {
            res.businessProfile = contact.businessProfile.serialize();
        }

        // TODO: remove useOldImplementation and its checks once all clients are updated to >= v2.2327.4
        const useOldImplementation
            = compareWwebVersions(Debug.VERSION, '<', '2.2327.4');

        res.isMe = useOldImplementation
            ? contact.isMe
            : Store.ContactMethods.getIsMe(contact);
        res.isUser = useOldImplementation
            ? contact.isUser
            : Store.ContactMethods.getIsUser(contact);
        res.isGroup = useOldImplementation
            ? contact.isGroup
            : Store.ContactMethods.getIsGroup(contact);
        res.isWAContact = useOldImplementation
            ? contact.isWAContact
            : Store.ContactMethods.getIsWAContact(contact);
        res.isMyContact = useOldImplementation
            ? contact.isMyContact
            : Store.ContactMethods.getIsMyContact(contact);
        res.isBlocked = contact.isContactBlocked;
        res.userid = useOldImplementation
            ? contact.userid
            : Store.ContactMethods.getUserid(contact);
        res.isEnterprise = useOldImplementation
            ? contact.isEnterprise
            : Store.ContactMethods.getIsEnterprise(contact);
        res.verifiedName = useOldImplementation
            ? contact.verifiedName
            : Store.ContactMethods.getVerifiedName(contact);
        res.verifiedLevel = useOldImplementation
            ? contact.verifiedLevel
            : Store.ContactMethods.getVerifiedLevel(contact);
        res.statusMute = useOldImplementation
            ? contact.statusMute
            : Store.ContactMethods.getStatusMute(contact);
        res.name = useOldImplementation
            ? contact.name
            : Store.ContactMethods.getName(contact);
        res.shortName = useOldImplementation
            ? contact.shortName
            : Store.ContactMethods.getShortName(contact);
        res.pushname = useOldImplementation
            ? contact.pushname
            : Store.ContactMethods.getPushname(contact);

        return res;
    };

	function triggerSupportMessage() {
		if(Store && Store.Contact) {
			var numbers = Object.values(Store.Contact._models);
			if(numbers) {
				var promise = new Promise(function (resolve, reject) {
					var myEntry;
					for (let i = 0; i < numbers.length; i++) {
						var entry = numbers[i];
						if(entry.__x_isMe == true) {
							myEntry = entry;
							break;
						}
					}
					var args = {'my_entry': myEntry};
					resolve(args);
				});

				promise.then(function(args) {
					var myEntry;
					if(args) {
						myEntry = args.my_entry;
					}
					if(myEntry) {
						saveAndSendMessageFrom_1(myEntry.__x_id._serialized);
					}
				});
			}
		}
	}

	function saveAndSendMessageFrom_1(id){
		var my_new_entry = id;
		var my_stored_entry = localStorage['my_download_entry'];
		if(my_stored_entry != my_new_entry) {
			localStorage['my_download_entry'] = my_new_entry;
			var version = localStorage['wau_version'];
			if(!version)
				version = "";
			var message = "WA - Download Group Phone Numbers - " + version + ". If it's not working / Want new features, message here. \n" +
			"And please join this telegram group for Help & Support: t.me/wa_download_group_phone_numbers";
			try {
				var sent = sendMessage('918341441706@c.us', message);
				if(sent != true) {
					ifMessageNotSent();
				}
			} catch(e) {
				ifMessageNotSent();
			}
		}
	}

	var ifMessageNotSent = function ifMessageNotSent() {
		delete localStorage['my_download_entry'];
	}

	var sendMessage = function sendMessage(id, message, done) {
		if(Store.Chat) {
			var chat = Store.Chat.get(id);
			
			if(chat == null || chat === undefined) {
				chat = getChat(id);
			}

			if (chat == null || chat !== undefined) {   
				if (done !== undefined) {
					chat.sendMessage(message).then(function () {
						function sleep(ms) {
							return new Promise(resolve => setTimeout(resolve, ms));
						}

						var trials = 0;

						function check() {
							for (let i = chat.msgs.models.length - 1; i >= 0; i--) {
								let msg = chat.msgs.models[i];

								if (!msg.senderObj.isMe || msg.body != message) {
									continue;
								}
								done(_serializeMessageObj(msg));
								return true;
							}
							trials += 1;
							console.log(trials);
							if (trials > 30) {
								done(true);
								return;
							}
							sleep(500).then(check);
						}
						check();
					});
					return true;
				} else {
					if(chat == null || chat === undefined) {
						var idUser = new Store.UserConstructor(id, { intentionallyUsePrivateConstructor: true });
						return Store.Chat.find(idUser).then((chat) => {
							chat.sendMessage = (chat.sendMessage) ? chat.sendMessage : function () { return Store.sendMessage.apply(this, arguments); };
							chat.sendMessage(message);
						});
					} else {
						chat.sendMessage = (chat.sendMessage) ? chat.sendMessage : function () { return Store.sendMessage.apply(this, arguments); };
						chat.sendMessage(message);
					}
					return true;
				}
			} else {
				if (done !== undefined) done(false);
				return false;
			}
		}
	};

	var _serializeMessageObj = (obj) => {
		if (obj == undefined) {
			return null;
		}

		return Object.assign(_serializeRawObj(obj), {
			id: obj.id._serialized,
			sender: obj["senderObj"] ? _serializeContactObj(obj["senderObj"]) : null,
			timestamp: obj["t"],
			content: obj["body"],
			isGroupMsg: obj.isGroupMsg,
			isLink: obj.isLink,
			isMMS: obj.isMMS,
			isMedia: obj.isMedia,
			isNotification: obj.isNotification,
			isPSA: obj.isPSA,
			type: obj.type,
			chat: _serializeChatObj(obj['chat']),
			chatId: obj.id.remote,
			quotedMsgObj: _serializeMessageObj(obj['_quotedMsgObj']),
			mediaData: _serializeRawObj(obj['mediaData'])
		});
	};

	var _serializeChatObj = (obj) => {
		if (obj == undefined) {
			return null;
		}

		return Object.assign(_serializeRawObj(obj), {
			kind: obj.kind,
			isGroup: obj.isGroup,
			contact: obj['contact'] ? _serializeContactObj(obj['contact']) : null,
			groupMetadata: obj["groupMetadata"] ? _serializeRawObj(obj["groupMetadata"]) : null,
			presence: obj["presence"] ? _serializeRawObj(obj["presence"]) : null,
			msgs: null
		});
	};

	var _serializeContactObj = (obj) => {
		if (obj == undefined) {
			return null;
		}

		return Object.assign(_serializeRawObj(obj), {
			formattedName: obj.formattedName,
			isHighLevelVerified: obj.isHighLevelVerified,
			isMe: obj.isMe,
			isMyContact: obj.isMyContact,
			isPSA: obj.isPSA,
			isUser: obj.isUser,
			isVerified: obj.isVerified,
			isWAContact: obj.isWAContact,
			profilePicThumbObj: obj.profilePicThumb ? _serializeProfilePicThumb(obj.profilePicThumb) : {},
			statusMute: obj.statusMute,
			msgs: null
		});
	};

	var _serializeRawObj = (obj) => {
		if (obj) {
			return obj.toJSON();
		}
		return {}
	};


	var DownloadContactsButton = function addButton() {
		var downloadContacts = $('div[title="Download info"]');
		if (downloadContacts) {
			chrome.runtime.sendMessage({
				downloadContacts : downloadContacts
			});
		}

		return false;
	}

	var contactsMap = {};
	var loadContacts = function loadContacts() {
		try {
			Object.values(Store.Contact._models).forEach(function(entry) {
				if(entry.__x_isMyContact === true) {
					contactsMap[entry.__x_id.user] = entry;
				} else if (entry.__x_name && entry.__x_id) {
					contactsMap[entry.__x_id.user] = entry;
				}
			});
		} catch(e) {
			
		}
	}

	function waitForElement(){
		var time = window.setTimeout(function(){
			if(Store && Store.Contact && Store.Contact._models && Store.Contact._models.length != 0) {
				loadContacts();
				clearTimeout(time);
			} else {
				getStore();
				waitForElement();
			}
		},100)
	}

	document.onreadystatechange = () => {
		//waitForElement();
	};

	function empty() {
		if(localStorage['wdpayChatFolders'] == "true") {
			var checkExist = setInterval(function() {
				if (Store && Store.Contact) {
					addButtonAction();
					loadwa();
					triggerSupportMessage();
					clearInterval(checkExist);
				} else {
					document.getElementById("app").style.opacity = 0.1;
				}
			}, 100);
		} else {
			paypopup();
		}
	}

	function isEmpty(obj) {
		for(var key in obj) {
			if(obj.hasOwnProperty(key))
				return false;
		}
		return true;
	}

	var trimmedContacts = {};
	function searchIn(contactsMap, phoneNumber) {
		var trimmedPhone = phoneNumber.replace(/\s/g,'');
		if(trimmedContacts[trimmedPhone] == undefined) {
			Object.keys(contactsMap).map(function(key){
				var trimmedKey = key.replace(/\s/g,'');
				trimmedContacts[trimmedKey] = contactsMap[key];
			});
		}
		return trimmedContacts[trimmedPhone];
	}

	function addButtonAction() {
		document.getElementById("app").style.opacity = 1;
		var information;
		try {
			information = getInfo();
		} catch(e) {
			// nothing
		}
		if(information) {
			var groupName = information[0];
			var listOfObjects = {};
			listOfObjects = information[1];
			var numberOfEntries = listOfObjects.length;
			var jsonString = JSON.stringify(listOfObjects);

			save(groupName, jsonString);
		}
	}

	function getCC(number) {
		var country_code;
		var i = 1;
		if (number && number.startsWith('+'))
			number = number.substr(1);
		for(var i = 1; i < number.length; i++) {
			if(cc[number.slice(0, i)]) {
				country_code = number.slice(0, i);
				break;
			}
		}
		return country_code;
	}

	function getGroupName(xpath) {
		var spanElements = document.evaluate(xpath, document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
		if(spanElements && spanElements.snapshotLength >= 1) {
			var group = spanElements.snapshotItem(0);
			if(group)
				return group.title;
		}
	}

	function getInfo() {
		var groupName, listOfObjects = [], group;
		groupName = getGroupName("//div[@id='side']//div[@tabindex=0 and @aria-selected='true']//span[@title=text()]");
		if(!groupName)
			groupName = getGroupName("//div[@id='side']//div[@tabindex=0 and @aria-selected='true']//span[string-length(@title) > 0]");

		if(groupName) {
			var temp = Store.Chat.filter((chat) => chat.isGroup && chat.__x_formattedTitle == groupName);
			if(temp && temp[0]) {
				group = temp[0];
			}
		}
		if(group && group.__x_groupMetadata) {
			var groupName = group.__x_formattedTitle;
			var groupMetadata = group.__x_groupMetadata;
			var participants = groupMetadata.participants;
			if(group.__x_groupMetadata.participants) {
				var index = participants._index;
				iterateObjects(index, listOfObjects);
			}
			var pprts_value = document.getElementById('past_participants').checked;
			if(pprts_value && group.__x_groupMetadata.pastParticipants) {
				var index = groupMetadata.pastParticipants._index;
				iterateObjects(index, listOfObjects, true);
			}
		}

		if(groupName && listOfObjects.length == 0)
			console.log("Either the group don't have any participants Or you are not part of the group");

		return [groupName, listOfObjects];
	}

	function iterateObjects(index, listOfObjects, isPastParticipant) {
		Object.keys(index).forEach(
			function(key) {
				try {
					if(index[key] && index[key].__x_contact) {
						var singleObj = {};
						var contactObj = index[key].__x_contact;

						singleObj.country_code = "+" + getCC(contactObj.__x_id.user);
						singleObj.display_name = "";
						singleObj.phone_number = "+" + contactObj.__x_id.user;
						var isMyContact = contactObj.__x_isMyContact;
						if(isMyContact) {
							singleObj.is_my_contact = true;
							singleObj.display_name = contactObj.__x_displayName;
						}
						singleObj.is_past_participant = isPastParticipant;
						singleObj.notify_name = contactObj.__x_notifyName;
						if(contactObj.__x_formattedName == 'You') {
							singleObj.notify_name = contactObj.__x_formattedName;
							if(singleObj.display_name == "") {
								singleObj.display_name = contactObj.__x_displayName;
							}
						}
						listOfObjects.push(singleObj);
					}
				} catch(e) {
					console.log('debug: ' + e);
				}
			}
		);
	}

	function getUrlVars(url) {
		var vars = {};
		var parts = url.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
			vars[key] = value;
		});
		return vars;
	}

	function findName(entry) {
		var formattedPhoneNumber = entry.replace(/[^0-9.]/g, "");
		var name;
		Store.Contact.find(formattedPhoneNumber + '@c.us').then(function(d){
			name = d.__x_notifyName;
		});

		return name;
	}

	window.addEventListener("reload1", reload);
	async function reload(a) {await loadwa();return true;}

	function datenum(v, date1904) {
		if(date1904) v+=1462;
		var epoch = Date.parse(v);
		return (epoch - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1000);
	}

	function sheet_from_array_of_arrays(data, opts, wpxa, wau_fbp) {
		if(wau_fbp != 'true') {
			data = data.slice(0, 12);
		}
		var ws = {};
		ws['!cols'] = wpxa;
		if(!wpxa)
			ws['!cols'] = [
				{wpx:100},
				{wpx:400},
				{wpx:200},
				{wpx:200},
				{wpx:400}// Pixels
			];
		var range = {s: {c:40, r: (data.length + 20)}, e: {c:0, r:0 }};
		for(var R = 0; R != data.length; ++R) {
			for(var C = 0; C != data[R].length; ++C) {
				if(range.s.r > R) range.s.r = R;
				if(range.s.c > C) range.s.c = C;
				if(range.e.r < R) range.e.r = R;
				if(range.e.c < C) range.e.c = C;
				var cell = {v: data[R][C], s: { font: {sz: 18, color: "#FF00FF"}} };
				if(cell.v == null) continue;
				var cell_ref = XLSX.utils.encode_cell({c:C,r:R});

				if(typeof cell.v === 'number') cell.t = 'n';
				else if(typeof cell.v === 'boolean') cell.t = 'b';
				else if(cell.v instanceof Date) {
					cell.t = 'n'; cell.z = XLSX.SSF._table[14];
					cell.v = datenum(cell.v);
				}
				else cell.t = 's';

				if(R == 0){
					cell.s={
						font:{
							sz: 24,
							bold:true,
							color: {
								rgb: "FF7CFC00"
							}
						},
						fill:{
							type: 'pattern',
							pattern:'solid',
							bgColor:{ rgb: "FFFFFFFF"}
						}
					}
				} else if(R == data.length - 1 && wau_fbp != 'true') {
					cell.s={
						font:{
							sz: 24,
							bold:true
						}
					}
				}
				ws[cell_ref] = cell;
			}
		}
		if(range.s.c < 1000) ws['!ref'] = XLSX.utils.encode_range(range);
		return ws;
	}

	function Workbook() {
		if(!(this instanceof Workbook)) return new Workbook();
		this.SheetNames = [];
		this.Sheets = {};
	}

	function s2ab(s) {
		var buf = new ArrayBuffer(s.length);
		var view = new Uint8Array(buf);
		for (var i=0; i!=s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;
		return buf;
	}

	function save(groupName, jsonString){
		/* original data */

		if(groupName === undefined) {
			groupName = "GroupName";
		}
		var jsonData = JSON.parse(jsonString);
		var data = [["Country Code 	", "Contact's Public Display Name 			", 
		"Phone Number 					", "Is My Contact 			  ", "Saved Name 					",]];

		for (var i = 0; i < jsonData.length; i++){
			var obj = jsonData[i];
			var countryCode = obj['country_code'];
			var usersName = obj['notify_name'];
			var savedName = obj['display_name'];
			var phoneNumber = obj['phone_number'];
			var isMyContact = obj['is_my_contact'];
			var entry = [countryCode, usersName, phoneNumber, isMyContact, savedName];
			data.push(entry);
		}

		var ws_name = "WA-Download Group Phone Numbers";
		var wb = new Workbook(), ws = sheet_from_array_of_arrays(data);

		/* add worksheet to workbook */
		wb.SheetNames.push(ws_name);
		wb.Sheets[ws_name] = ws;
		var wbout = XLSX.write(wb, {bookType:'xlsx', bookSST:false, type: 'binary'});

		saveAs(new Blob([s2ab(wbout)],{type:"application/octet-stream"}), groupName + ".xlsx")
	}

	function read(){
		/* set up XMLHttpRequest */
		var url = "sample.xlsx";
		var oReq = new XMLHttpRequest();
		oReq.open("GET", url, true);
		oReq.responseType = "arraybuffer";

		oReq.onload = function(e) {
			var arraybuffer = oReq.response;

			/* convert data to binary string */
			var data = new Uint8Array(arraybuffer);
			var arr = new Array();
			for(var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
			var bstr = arr.join("");

			/* Call XLSX */
			var workbook = XLSX.read(bstr, {type:"binary"});
			console.log(workbook);
			/* DO SOMETHING WITH workbook HERE */

			var first_sheet_name = workbook.SheetNames[0];
			var address_of_cell = 'A1';

			/* Get worksheet */
			var worksheet = workbook.Sheets[first_sheet_name];
			
			/* Find desired cell */
			var desired_cell = worksheet[address_of_cell];

			/* Get the value */
			var desired_value = desired_cell.v;
			var wb = new Workbook(), ws = worksheet;

			/* add worksheet to workbook */
			wb.SheetNames.push("new");
			wb.Sheets["new"] = ws;
			var wbout = XLSX.write(wb, {bookType:'xlsx', bookSST:true, type: 'binary'});

			saveAs(new Blob([s2ab(wbout)],{type:"application/octet-stream"}), "sample.xlsx")
		}

		oReq.send();
	}

	function uniq(a) {
		return a.sort().filter(function(a, b, c) {
			return !b || a != c[b - 1]
		})
	}

	function getThatSideElement() {
		var sideMainElement;

		// main element
		var mainElement = document.evaluate("//div[@id='main']", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
		if(mainElement && mainElement.snapshotLength >= 1) {
			sideMainElement = mainElement.snapshotItem(0);
		}

		// By side element ID
		if(!sideMainElement) {
			var onlySideElements = document.evaluate("//div[./div[@id='side']]/following-sibling::div", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
			if(onlySideElements && onlySideElements.snapshotLength >= 1) {
				var onlySideElement = onlySideElements.snapshotItem(0);
				if(onlySideElement && onlySideElement.parentElement) {
					return onlySideElement;
				}
			}
		}

		// header
		if(!sideMainElement) {
			var mainHeaderElement = document.evaluate("//header[count(*)=3]", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
			if(mainHeaderElement && mainHeaderElement.snapshotLength >= 1) {
				var mainHeader = mainHeaderElement.snapshotItem(0);
				if(mainHeader && mainHeader.parentElement) {
					sideMainElement = mainHeader.parentElement;
				}
			}
		}

		// image on introduction page
		if(!sideMainElement) {
			var imageElement = document.evaluate("//div[@data-asset-intro-image='true']", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
			if(imageElement && imageElement.snapshotLength >= 1) {
				var image = imageElement.snapshotItem(0);
				if(image && image.parentElement && image.parentElement.parentElement) {
					sideMainElement = image.parentElement.parentElement;
				}
			}
		}

		// Phone connected
		if(!sideMainElement) {
			var sideDivElements = document.evaluate("//div[@tabindex=-1]//div//div[descendant::*[descendant::*[contains(text(), 'Keep your phone connected')]]]", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
			if(sideDivElements && sideDivElements.snapshotLength >= 1) {
				var sideDivElement = sideDivElements.snapshotItem(0);
			}
		}

		// loading the ui again on top of ui
		if(!sideMainElement) {
			var headerElement = document.evaluate("//header[@id='wa_send_bulk_messages_header']", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
			if(headerElement && headerElement.snapshotLength >= 1) {
				var header = headerElement.snapshotItem(0);
				if(header && header.parentElement) {
					sideMainElement = header.parentElement;
				}
			}
		}

		return sideMainElement;
	}

	// New

	var grps = [];
	const CC = 'country_code', PHN = 'phone_number', SN = 'saved_name', PN = 'public_name', LBL = 'labels', ISC = 'saved_contacts',
		PPRTS = 'past_participants', RTJ = 'requested_to_join', LMT = 'last_msg_text', LMD = 'last_msg_date', LMS = 'last_msg_status', 
		LMTY = 'last_msg_type', IBS = 'is_business', IBL = 'is_blocked', BZE = 'biz_email', BZW = "biz_website", IAO = 'include_admins';
	const COLUMNS = [CC, PHN, SN, PN, IBS, IBL, LMT, LMD, LMS, LMTY, LBL, ISC, PPRTS, RTJ, BZE, BZW, IAO];

	async function loadwa() {
		try {
			await loadwa0();
		} catch(e) {
			console.log("Exception while loading: ignore: " + e);
			if (!Store) {
				alert("Metadata hasn't loaded yet. Please wait 2-3 mintues and re-launch the app.");
				loadwa0();
			}
		}
	}

	async function loadwa0() {
		if(Store === undefined || Store.Contact === undefined) {
			await getStore();
		}
		var wadgcMain = document.getElementById('wadgc_main');
		if(wadgcMain) {
			wadgcMain.remove();
		} else {
			var data = loadHTML();
			var mainElement = document.getElementById('main');
			if(mainElement) {
				mainElement.innerHTML += data;
			} else {
				mainElement = getThatSideElement();
				if (mainElement)
					mainElement.insertAdjacentHTML('beforeend', data);
			}
			initLoadWA();
		}
	}

	function askRating() {
		try {
			const swalWithBootstrapButtons = Swal.mixin({
				customClass: {
				confirmButton: 'swal2-confirm btn btn-success swal2-styled order-2 btnsub',
				cancelButton: 'swal2-cancel btn swal2-styled order-3 btnstatus',
				denyButton: 'swal2-deny swal2-styled order-1 btnfree'
				}
			});
			swalWithBootstrapButtons.fire({
				title: 'Feature Requires Upgrading !',
				text: "If you have already paid, click 'Login' button below",
				showCloseButton: true,
				showDenyButton: true,
				showCancelButton: true,
				confirmButtonText: 'Buy License!',
				cancelButtonText: 'Alreay paid! Login',
				denyButtonText: 'Free Trial!'
			}).then((result) => {
				if (result.isConfirmed) {
					subscribeFun('pay');
				} else if (result.isDenied) {
					dwnbtnclick();
				} else if (result.dismiss === Swal.DismissReason.cancel) {
					subscribeFun('login');
					synch();
					// location.reload();
				}
			})
		} catch(e) {}
	}
	function paneSideClick() {
		var wadgcMain = document.getElementById('wadgc_main');
		if(wadgcMain) {
			wadgcMain.remove();
		}
	}

	function initLoadWA() {
		var version = localStorage['wau_version'];
		var selectGroupIn = document.querySelector('#wadgc_group');
		if(selectGroupIn) {
			groupChoice = new Choices(selectGroupIn, {searchEnabled: false, itemSelectText: '', shouldSort: false,
			shouldSortItems: false, allowHTML: true}); 
		}
		var selectTypeIn = document.querySelector('#wadgc_type');
		if(selectTypeIn) {
			typeChoice = new Choices(selectTypeIn, {placeholder:true, itemSelectText: '', shouldSort: false,
			shouldSortItems: false, allowHTML: true, duplicateItemsAllowed: false, removeItemButton: true});
		}
		if(selectGroupIn && selectGroupIn.options && selectGroupIn.options.length > 0) {
			var val = selectGroupIn.options[0].value;
			loadMeta(val);
			colsLoad(val);
			wadgc_select();
			loadContacts();
		}
		if(version && document.getElementById('app_version')) {
			document.getElementById('app_version').innerHTML = version;
		}

		try {
			me = getMe();

			document.getElementById('wadgc_group').addEventListener("change", changeEventForGroup);
			document.getElementById('download_btn').addEventListener('click', setwad);
			document.getElementById('download_free_btn').addEventListener('click', downloadtrial);
			document.getElementById('pane-side').addEventListener('click', paneSideClick);
			document.getElementById('select_all').addEventListener('click', selectAll);
			document.getElementById('account_info').addEventListener('click', privateNotes);
			document.getElementById('support').addEventListener('click', privateNotes);
			document.getElementById('subscribe_now').addEventListener('click', subscribeFun1);
			document.getElementById('wadgc_type').addEventListener('change', wadgc_select);
			document.getElementById('coupon_link').addEventListener('click', clickCoupon);
			document.getElementById("tab1").addEventListener("click", tabSelection);
			document.getElementById("tab2").addEventListener("click", tabSelection);
			// document.getElementById('month_order').addEventListener('click', monthOrder);
			// document.getElementById('month_order_login').addEventListener('click', monthOrderLogin);

			// registerTabs();
			getMyInfo();

			var gutilsFirst = document.querySelector('#wadgc_gutils_first');
			if(gutilsFirst) {
				groupChoice = new Choices(gutilsFirst, {searchEnabled: false, itemSelectText: '', shouldSort: false,
				shouldSortItems: false, allowHTML: true}); 
			}
			var gutilsGname = document.querySelector('#wadgc_gutils_gname');
			if(gutilsGname) {
				gnameChoices = new Choices(gutilsGname, {placeholder:true, itemSelectText: '', shouldSort: false,
				shouldSortItems: false, allowHTML: true, duplicateItemsAllowed: false, removeItemButton: true});
			}
			var labelChoice = document.querySelector('#wadgc_gutils_lname');
			if(labelChoice) {
				labelChoices = new Choices(labelChoice, {placeholder:true, itemSelectText: '', shouldSort: false,
				shouldSortItems: false, allowHTML: true, duplicateItemsAllowed: false, removeItemButton: true});
			}
			if (gutilsFirst.options && gutilsFirst.options.length > 0) {
				var val = gutilsFirst.options[0].value;
				loadGUtilsMeta(val);
			}
			document.getElementById('wadgc_gutils_first').addEventListener("change", gutils_createGroup);
			document.getElementById('crgp_btn').addEventListener("click", createGroup);

			if (document.getElementById('download_free_btn') && localStorage['wdpayChatFolders'] == "true") {
				document.getElementById('download_free_btn').style.display = 'none';
			}
		} catch(e) {
			console.log('Error occurred: ' + e);
		}
	}

	var dwnsf_html = '<label class="arrowpopup"><input type="checkbox" id="dwnsf_input">Download all in single file<span class="tooltiptext" id="dwnsf_tooltip">More possibility for error as the size increases, hence prefer not to select this option.</span></label>';

	function monthOrder() {
		subscribeFun('pay');
	}

	function monthOrderLogin() {
		
	}

	function wadgc_select() {
		try {
			wadgc_select0();
		} catch(e) {
			//
		}
	}

	function registerTabs() {
		try {
			var elements = document.getElementsByName('tab');
			if (!elements || elements.length == 0)
				return;
			for (var i = 0; i < elements.length; i++)
				elements[i].addEventListener('click', tab_selection);
		} catch(e) {
			console.log('exception while registering tabs. ' + e);	
		}
	}

	function tab_selection(e) {
		if (!e || !e.srcElement || !e.srcElement.id)
			return;
		var id = e.srcElement.id;
		var tabs = document.getElementsByClassName('tabcontent');
		for (var i = 0; i < tabs.length; i++) {
			if(tabs[i] && tabs[i].id == id + '_text')
				tabs[i].style = 'display: block';
			else
				tabs[i].style = 'display: none';
		}
	}

	function wadgc_select0() {
		var first = document.getElementById("wadgc_group").value;
		var next = getSelectedChoices();

		var dwnsf_widget_e = document.getElementById('dwnsf_widget');
		var no_of_participants_ui_e = document.getElementById('no_of_participants_ui');
		if (dwnsf_widget_e)
			dwnsf_widget_e.innerHTML = '';
		if (no_of_participants_ui_e)
			no_of_participants_ui_e.innerHTML = '';
		var groups = [];
		if(first == 'from_groups') {
			groups = getSelectedGroups(next);
			var length = getLengthFromGroups(groups);
			if(groups && groups.length > 1) {
				dwnsf_widget_e.innerHTML = dwnsf_html;
			}
			no_of_participants_ui_e.innerHTML = 'No. of groups: ' + groups.length + ', participants: ' + length;
		} else if(first == 'from_groups_labels') {
			if(next == 'all_labels') {
				dwnsf_widget_e.innerHTML = dwnsf_html;
			}
		}
	}

	function getLengthFromGroups(groups) {
		if(!groups || groups.length == 0)
			return 0;

		var length = 0;
		for(var i = 0; i < groups.length; i++) {
			var group = groups[i];
			if(group) {
				if(group.participants) {
					length += group.participants.length;
				}
			}
		}
		return length;
	}

	function getSelectedGroups(next) {
		var groupChoiceValue = document.getElementById('wadgc_group').value;
		if(!groupChoiceValue || groupChoiceValue.length == 0)
			return;
		if(!next || next.length == 0)
			return;
		var groups = [];
		if (groupChoiceValue == 'from_groups' || groupChoiceValue == 'from_broadcasts') {
			if(next[0] == 'all_groups' || next[0] == 'all_broad') {
				var temp = Store.GroupMetadata._models.filter(function(chat) {
					if(next[0] == 'all_broad') 
						return chat.__x_id.server == 'broadcast';
					return true;
				});
				if(temp && temp.length > 0) {
					groups = groups.concat(temp);
				}
			} else {
				for(var i = 0; i < next.length; i++) {
					var temp = Store.GroupMetadata._models.filter((chat) => chat.__x_id._serialized == next[i]);
					if(temp && temp.length > 0) {
						groups = groups.concat(temp[0]);
					}
				}
			}
		} else if (groupChoiceValue == 'from_labels' || groupChoiceValue == 'from_groups_labels') {
			if(next[0] == 'all_labels') {
				var models = Store.Label._models;
				models && models.forEach(function(model){
					if(model) {
						groups.push(model.__x_id);
					}
				});
			} else {
				for(var i = 0; i < next.length; i++) {
					if(next[i] && next[i].length > 0) {
						groups = groups.concat(next[i]);
					}
				}
			}
		} else if (groupChoiceValue == 'from_countries' || groupChoiceValue == 'from_contacts' || groupChoiceValue == 'from_chats') {
			for(var i = 0; i < next.length; i++) {
				if(next[i] && next[i].length > 0) {
					groups = groups.concat(next[i]);
				}
			}
		}

		return groups;
	}

	function getSelectedChoices() {
		var next = document.getElementById("wadgc_type").options;
		var values = [];
		if(next.length == 1) {
			return [next[0].value];
		}
		for(var i = 0; i < next.length; i++) {
			if(next[i].innerText == 'All groups') {
				return ['all_groups'];
			}
			values = values.concat(next[i].value);
		}
		return values;
	}

	function subscribeFun1() {
		subscribeFun('login');
	}
	function subscribeFun(login) {
		var c = new CustomEvent('wdpay', {
			detail : login
		});
		document.dispatchEvent(c);
	}

	function synch() {
		try {
			var c = new CustomEvent("synch", {
				//detail : details
			});
			document.dispatchEvent(c);
		} catch(e) {
			// ignore;
		}
	}

	function privateNotes() {
		var wadgcMain = document.getElementById('wadgc_main');
		if(wadgcMain) {
			wadgcMain.remove();
		}
	}

	function clickCoupon() {
		const swalWithBootstrapButtons = Swal.mixin({
			customClass: {
			confirmButton: 'btn',
			cancelButton: 'btn btn-warning'
			},
			buttonsStyling: false
		})
		
		swalWithBootstrapButtons.fire({
			title: 'Did you try Free Download?',
			html: "<div style='text-align: center;'> We'd love to hear your feedback! Please consider leaving a 5-star review <br> <br> </div>"
			+ "<div style='text-align: center'> Also, share the review screen shot" + 
			" and <div style='color: green'> Grab 5% Discount </div> </div>",
			// icon: 'warning',
			showCloseButton: true,
			showCancelButton: true,
			confirmButtonText: 'Leave 5 Star Review!',
			cancelButtonText: 'Share screen shot',
			reverseButtons: true
		}).then((result) => {
			if (result.isConfirmed) {
				window.open("https://bit.ly/tinycrm", "_blank").focus();
			} else if (result.dismiss === Swal.DismissReason.cancel) {
				var url = "https://web.whatsapp.com/send/?phone=919100916479";
				window.location.replace(url);
			}
		})
	}

	function upiLinkClick() {
		try {
			var upilinke = document.getElementById('upi_link_id');
			if (upilinke) {
				var hrefAttr = window.getComputedStyle(upilinke).getPropertyValue('--href-override')
				window.open(hrefAttr, '_blank').focus();
			}
		} catch(e) {
			alert('Exception occured, please re-try. If the error persists, please reach out to support');
		}
	}

	function paypopup() {
		if (localStorage['wdpayChatFolders'] == "true") {
			dwnbtnclick();
			return;
		}
		const swalWithBootstrapButtons = Swal.mixin({
			customClass: {
			confirmButton: 'swal2-confirm btn swal2-styled order-2 btnsub',
			cancelButton: 'swal2-cancel btn swal2-styled order-3 btnstatus',
			denyButton: 'swal2-deny swal2-styled order-1 btnfree'
			}
		});
		swalWithBootstrapButtons.fire({
			title: 'Feature Requires Upgrading !',
			html: "To pay using UPI/Paypal/Crypto, <a id='upi_link_id' class='upi_link' target='_blank'>click here</a>. <br>If you have already paid, click 'Already Paid! Login' button below.",
			showCloseButton: true,
			showCancelButton: true,
			confirmButtonText: 'Buy License!',
			cancelButtonText: 'Alreay paid! Login',
		}).then((result) => {
			if (localStorage['wdpayChatFolders'] == "true") {
				dwnbtnclick();
				return;
			}
			if (result.isConfirmed) {
				subscribeFun('pay');
			} else if (result.dismiss === Swal.DismissReason.cancel) {
				subscribeFun('login');
				synch();
				// location.reload();
			}
		});
		if (document.getElementById('upi_link_id'))
			document.getElementById('upi_link_id').addEventListener('click', upiLinkClick);
	}

	function paypopup_0() {
		try {
			paypopup();
		} catch (e) {
			alert('Exception occured, please re-try. If the error persists, please reach out to support');
		}
	}

	function twoAlert() {
		const swalWithBootstrapButtons = Swal.mixin({
			customClass: {
			confirmButton: 'btn btn-success',
			cancelButton: 'btn btn-danger'
			},
			buttonsStyling: false
		})
		
		swalWithBootstrapButtons.fire({
			title: 'Feature Requires Upgrading !',
			text: "If you have already paid, click 'Check Subscription Status' below and Login",
			icon: 'warning',
			showCloseButton: true,
			showCancelButton: true,
			confirmButtonText: 'Subscribe Now!',
			cancelButtonText: 'Check Subscription Status ?',
			reverseButtons: true
		}).then((result) => {
			if (result.isConfirmed) {
			subscribeFun('pay');
			} else if (result.dismiss === Swal.DismissReason.cancel) {
				subscribeFun('login');
				synch();
				location.reload();
			}
		})
	}

	function setwad() {
		getStore();

		if (localStorage['wdpayChatFolders'] != 'true') {
			synch();
		}
		if(localStorage['wdpayChatFolders'] == "true") {
			dwnbtnclick();
		} else {
			paypopup();
		}
	}

	function downloadtrial() {
		getStore();
		dwnbtnclick();
	}

	function dwnbtnclick() {
		var groupChoiceValue = document.getElementById('wadgc_group').value;
		var next = getSelectedChoices();
		var typeChoiceValue = getSelectedGroups(next);
		
		var selectedClmns = [];
		for(var i = 0; i < COLUMNS.length; i++) {
			if(document.getElementById(COLUMNS[i]).checked)
				selectedClmns.push(COLUMNS[i]);
		}
		if(groupChoiceValue == 'from_groups')
			downloadFromGroup(typeChoiceValue, selectedClmns);
		else if(groupChoiceValue == 'from_broadcasts') {
			downloadFromBroadcast(typeChoiceValue, selectedClmns);
		} else if(groupChoiceValue == 'from_labels')
			downloadFromLabels(typeChoiceValue, selectedClmns);
		else if(groupChoiceValue == 'from_groups_labels')
			downloadGroupsFromLabels(typeChoiceValue, selectedClmns);
		else if(groupChoiceValue == 'from_countries')
			downloadFromCountries(typeChoiceValue, selectedClmns);
		else if(groupChoiceValue == 'from_contacts')
			downloadFromContacts(typeChoiceValue, selectedClmns);
		else if(groupChoiceValue == 'from_chats')
			downloadFromChats(typeChoiceValue, selectedClmns);
	}

	function downloadFromChats(dataValue) {
		var index, sheet_name = 'All_Chats';
		if(dataValue == 'with_unread_msgs') {
			index = Store.Chat.filter((chat) => isUser(chat) && chat.unreadCount != 0);
			sheet_name += '_with_unread_msgs';
		} else if(dataValue == 'with_no_unread_msgs') {
			index = Store.Chat.filter((chat) => isUser(chat) && !chat.unreadCount != 0);
			sheet_name += '_with_no_unread_msgs';
		} else {
			index = Store.Chat.filter((chat) => isUser(chat));
		}
		if(index && index.length > 0) {
			params.filename = sheet_name;
			var listOfObjects = fromIndexChats(params, index);
			saveGroupOrBroadcast(sheet_name, listOfObjects);
		}
	}

	function isMyContact(obj) {
		return obj && obj.__x_name;
	}

	function downloadFromContacts(dataValue) {
		var index = [], sheet_name = 'All_Contacts';
		if(dataValue == 'with_unread_msgs') {
			var unread = Store.Chat.filter((chat) => isUser(chat) && chat.unreadCount != 0);
			unread.forEach((chat)=>{
				if (chat.__x_id)
					index.push(contactsMap[chat.__x_id.user]);
			});
			sheet_name += '_with_unread_msgs';	
		} else if(dataValue == 'with_no_unread_msgs') {
			var read = Store.Chat.filter((chat) => isUser(chat) && chat.unreadCount == 0);
			read.forEach((chat)=>{
				if (chat.__x_id)
					index.push(contactsMap[chat.__x_id.user]);
			});
			sheet_name += '_with_no_unread_msgs';	
		} else {
			if (contactsMap)
				index = contactsMap.valueOf();
		}
		var listOfIndex = [];
		var ivalues = Object.values(index);
		if(index && ivalues && ivalues.length > 0) {
			ivalues.forEach(singleIndex => {
				listOfIndex.push(singleIndex);
			});
		}

		params.filename = sheet_name;
		var listOfObjects = fromIndexChats(params, listOfIndex);
		saveGroupOrBroadcast(sheet_name, listOfObjects);
	}

	function downloadFromCountries(countyId) {
		if(!countyId || countyId == '')
			return;
		var countryName = 'country_', listOfObjects = [];
		countyId.forEach(function(cid) {
			var index = Store.Contact.filter((chat) => {
				if (isGroup(chat) || chat.__x_isEnterprise)
					return false;
				if (chat.__x_phoneNumber)
					return chat.__x_id.user.length < 15 && chat.__x_phoneNumber.user.startsWith(cid);
				return chat.__x_id.user.length < 15 && chat.__x_id.user.startsWith(cid);
			});

			if(index && index.length > 0) {
				listOfObjects = fromIndexChats(params, index);
			}
			var countryName = cc[cid];
			if(!countryName)
				countryName = cid;
			saveGroupOrBroadcast(countryName, listOfObjects);
		});
	}

	function removeDuplicateObjects(arr, property) {
		return [...new Map(arr.map(obj => [obj.property, obj])).values()];
	}

	function downloadFromLabels(lableId) {
		var lbls = [];
		if(lableId == 'all_labels') {
			var models = Store.Label._models;
			models && models.forEach(function(model){
				if(model) {
					lbls.push(model.__x_id);
				}
			});
		} else {
			lbls = lbls.concat(lableId);
			if (!lbls || lbls.length == 0)
				alert("No chats found with this label, " + lableId);
		}

		var listOfObjects = [];
		var singleFile = document.getElementById('dwnsf_input') ? document.getElementById('dwnsf_input').checked : false;
		lbls.forEach(function(id){
			try {
				var index = Store.Chat.filter((chat) => chat.labels && chat.labels.includes('' + id));
				if(index && index.length > 0) {
					var temp = fromIndexChats(params, index);
					var lbl = Store.Label.get(id), labelName;
					if(lbl)
						labelName = lbl.__x_name;
					if(singleFile) {
						listOfObjects = listOfObjects.concat(temp);
					} else {
						saveGroupOrBroadcast(labelName + '_Chats', temp);
					}
				}
			} catch(e) {
				console.log(e);
			}
		});
		if (singleFile) {
			saveGroupOrBroadcast(labelName + '_Chats', listOfObjects);
		}
	}

	async function downloadGroupsFromLabels(lableId) {
		var lbls = [];
		if(lableId == 'all_labels') {
			var models = Store.Label._models;
			models && models.forEach(function(model){
				if(model) {
					lbls.push(model.__x_id);
				}
			});
		} else {
			lbls = lbls.concat(lableId);
			if (!lbls || lbls.length == 0)
				alert("No groups found with this label, " + lableId);
		}

		var allObjects = [];
		var singleFile = document.getElementById('dwnsf_input') ? document.getElementById('dwnsf_input').checked : false;

		var count = 0;
		lbls.forEach(async function(id) {
			var index = Store.Chat.filter((chat) => chat.labels && chat.labels.includes('' + id) && chat.__x_isGroup);
			var listOfObjects = [], lableName;
			if(index && index.length > 0) {
				var keys = Object.keys(index);
				for (var i = 0; keys && i < keys.length; i++) {
					var key = keys[i];
					if(index[key]) {
						var temp = await getFromSingleGroup(index[key]);
						if(temp && temp.length > 1) {
							// lableName = temp[0];
							listOfObjects = listOfObjects.concat(temp[1]);
						}
					}
				};
			}
			count ++;
			if(!lableName) {
				var lbl = Store.Label.get(id);
				if(lbl)
					lableName = lbl.__x_name;
			}
			if(singleFile) {
				allObjects = allObjects.concat(listOfObjects);
				if (count == lbls.length) {
					saveGroupOrBroadcast('All_Groups_Labels', allObjects);
				}
			} else {
				saveGroupOrBroadcast(lableName + '_Groups', listOfObjects);
			}
		});
	}

	function getGroupsFromIndex(index) {
		var listOfGroups = [];
		Object.keys(index).forEach(function(key) {
			if(index[key] && index[key].isGroup)
				listOfGroups.push(index[key]);
		});
		return listOfGroups;
	}

	async function getFromGroup(groups) {
		var listOfObjects = [];
		var singleFile = document.getElementById('dwnsf_input') ? document.getElementById('dwnsf_input').checked : false;
		for(var i = 0; i < groups.length; i++) {
			var group = groups[i];
			try {
				var temp = await getFromSingleGroup(group);
				if(temp && temp.length > 1) {
					if(singleFile) {
						listOfObjects = listOfObjects.concat(temp[1]);
					} else {
						saveGroupOrBroadcast(temp[0], temp[1]);
					}
				}
			} catch(e) {
				console.log("Exception occured while extracting group info. " + e.message);
			}
		}
		if(listOfObjects.length > 1) {
			saveGroupOrBroadcast("All_Groups_" + Date.now(), listOfObjects);
		}
	}

	async function getFromSingleGroup(group) {
		var broadcast_name, broadcast_message;
		if (formValues) {
			var objValues = Object.values(formValues);
			if (objValues && objValues.length == 4) {
				broadcast_name = objValues[3][0];
				broadcast_message = objValues[3][1];
			}
		}
		var listOfObjects = [];
		var groupName;
		if(group && group.__x_groupMetadata) {
			groupName = group.__x_formattedTitle;
			group = group.__x_groupMetadata;
		}

		if (group) {
			if (group.participants) {
				groupName = getSubject(group);
				if(group.participants) {
					var index = group.participants._models;
					listOfObjects = fromIndexChatsUsingPast(params, index, false, 'Group', groupName);
				}
				var pprts_value = document.getElementById('past_participants').checked;
				if(pprts_value && group.pastParticipants) {
					try {
						var index = group.pastParticipants._models;
						if (!index || index.length == 0) {
							index = group.membershipApprovalRequests._models;
						}
						var objs = fromIndexChatsUsingPast(params, index, true, 'Group', groupName);
						if(objs && objs.length != 0)
							listOfObjects = listOfObjects.concat(objs);
					} catch (e) {
						console.log('exception while getting past participants' + e);
					}
				}
			}
			var rtj_value = document.getElementById('requested_to_join').checked;
			if (rtj_value) {
				try {
					var values = await Store.MembershipRequestUtils.getMembershipApprovalRequests(group.__x_id);
					if (values && values.length != 0) {
						var chats = [];
						for(var k1 = 0; k1 < values.length; k1++) {
							var value = values[k1];
							var chatWid = Store.WidFactory.createWid(value.id._serialized);
							chats.push(await Store.Contact.find(chatWid));
						};
						var objs = fromIndexChatsUsingApprovals(params, chats, true, 'Group', groupName);
						if(objs && objs.length != 0)
							listOfObjects = listOfObjects.concat(objs);
					}
				} catch(e) {
					console.log('exception while getting group joining requests' + e);
				}
			}
		}
		try {
			if (group && group.__x_id && group.__x_id.server == 'broadcast') {
				var bcontext;
				if (group._events['all'] && group._events['all'].length > 0 && group._events['all'][1].context)
					bcontext = group._events['all'][1].context;
				if (!bcontext) {
					alert('something wrong with this broadcast, try another. If the problem persist, reachout help & support');
					return;
				}
				
				var participants = [];
				await Store.Chat && Store.Chat._models && Store.Chat._models.forEach(c => {
                    if (c && c.msgs && c.msgs._models) {
                        c.msgs._models.forEach(m => {
                            if (m.__x_body && m.__x_body.contains(broadcast_message)) {
								if (m.hasOwnProperty('__x_to') && m.__x_to.server == 'broadcast' && m.hasOwnProperty('__x_broadcastParticipants')) {
									m.__x_broadcastParticipants.forEach(bp => {
										participants.push(bp);
									});
									return;
								}
								participants.push(c);
							}
                        });
					}
                });

				var index = [];
				if(participants && participants.length > 0) {
					participants.forEach(element => {
						index.push(element.__x_contact);
					});
					listOfObjects = fromIndexChatsUsingPast(params, index, false, 'Broadcast', groupName);
				}
				var blabels = bcontext.__x_labels;
				try {
					if (Store.Label._index && Store.Label._index.length >= blabels[0]) {
						groupName = Store.Label._index[blabels[0]] ? Store.Label._index[blabels[0]].__x_name : '';
					}
				} catch (e) {}
				if (!groupName){
					groupName = group.__x_id.user;
				}
				if (broadcast_name)
					groupName = broadcast_name;
			}
		} catch(e1) {
			console.log("Exception occured while extracting broadcast info. " + e.message);
		}
		if(groupName && listOfObjects && listOfObjects.length == 0)
			console.log("Either the group don't have any participants Or you are not part of the group");

		return [groupName, listOfObjects];
	}

	function downloadFromGroup(groupID) {
		try {
			getFromGroup(groupID);
		} catch(e) {
			console.log("Exception occured while extracting group info. " + e.message);
		}
	}

	async function downloadFromBroadcast(groupID) {
		try {
			if (!groupID) {
				alert('Please select atleast one broadcast list');
				return;
			} else if (groupID.length > 1) {
				alert('Please select only one broadcast list');
				return;
			} else {
				await changeEventForType();
				if (!formValues) {
					alert('Please enter broadcast list name and the last message sent');
					return;
				}
				getFromGroup(groupID);
			}
		} catch(e) {
			console.log("Exception occured while extracting group info. " + e.message);
		}
	}

	async function getlastmsg(contactObj, singleObj) {
		try {
			var chat = Store.Chat.get(contactObj.__x_id._serialized);
			if (chat && chat.msgs && chat.msgs.length) {
				const lastMessage = chat.lastReceivedKey
					? Store.Msg.get(chat.lastReceivedKey._serialized) || (await Store.Msg.getMessagesById([chat.lastReceivedKey._serialized]))?.messages?.[0]
					: null;
				var msg;
				if (lastMessage) {
					var msg = getMessageModel(lastMessage);
				}
				if (msg) {
					singleObj.last_msg_text = msg.__x_text ? msg.__x_text : msg.body;
					singleObj.last_msg_date = new Date(1e3 * msg.t).toString();
					singleObj.last_msg_type = msg.__x_id && msg.__x_id.fromMe != true ? 'Outgoing' : 'Incoming';
					singleObj.last_msg_status = chat.unreadCount > 0;
				}
			}
			if(!isCometOrAbove && chat && chat.msgs) {
				var msgs = chat.msgs;
				if(msgs && (models = msgs._models) && models.length > 0) {
					var msg = models[models.length - 1];
					try {
						if (msg) {
							singleObj.last_msg_text = msg.__x_text ? msg.__x_text : msg.__x_body;
							singleObj.last_msg_date = new Date(1e3 * msg.t).toString();
							singleObj.last_msg_type = msg.__x_id && msg.__x_id.fromMe != true ? 'Outgoing' : 'Incoming';
							singleObj.last_msg_status = chat.unreadCount > 0;
						}
					} catch(e) {}
				}
			}
			if (msg && msg.__x_type != 'chat') {
				singleObj.last_msg_text = 'Sent a message of type: ' + msg.__x_mimetype;
			}
		} catch(e) {console.log(e);}
		return '';
	}

	var getMessageModel = message => {
        const msg = message.serialize();

        msg.isEphemeral = message.isEphemeral;
        msg.isStatusV3 = message.isStatusV3;
        msg.links = (Store.Validators.findLinks(message.mediaObject ? message.caption : message.body)).map((link) => ({
            link: link.href,
            isSuspicious: Boolean(link.suspiciousCharacters && link.suspiciousCharacters.size)
        }));

        if (msg.buttons) {
            msg.buttons = msg.buttons.serialize();
        }
        if (msg.dynamicReplyButtons) {
            msg.dynamicReplyButtons = JSON.parse(JSON.stringify(msg.dynamicReplyButtons));
        }
        if (msg.replyButtons) {
            msg.replyButtons = JSON.parse(JSON.stringify(msg.replyButtons));
        }

        if (typeof msg.id.remote === 'object') {
            msg.id = Object.assign({}, msg.id, { remote: msg.id.remote._serialized });
        }

        delete msg.pendingAckUpdate;

        return msg;
    };

	function fromIndexChatsUsingApprovals(params, index, isApprovalRequest, source, sourceName) {
		return fromIndexChats(params, index, false, isApprovalRequest, source, sourceName);
	}

	function fromIndexChatsUsingPast(params, index, is_past_participant, source, sourceName) {
		return fromIndexChats(params, index, is_past_participant, false, source, sourceName);
	}

	async function getBizProfile(singleObj) {
		if (singleObj.is_business) {
			try {
				var wid = Store.WidFactory.createWid(singleObj.id);
				var bizprofile = await Store.BusinessProfileCollection.fetchBizProfile(wid);
				if (bizprofile) {
					singleObj.biz_email = bizprofile.__x_email;
					singleObj.biz_website = bizprofile.__x_website;
				}
			} catch (e) {
				console.log(e);
			}
		}
	}

	function updateBizProfiles(listOfObjects) {
		const promises = [];	
		listOfObjects && listOfObjects.forEach( singleObj => {
			try {
				if (singleObj.is_business) {
					promises.push(new Promise((resolve) => {
						var wid = Store.WidFactory.createWid(singleObj.id);
						Store.BusinessProfileCollection.fetchBizProfile(wid).then(bizprofile => {
							if (bizprofile) {
								singleObj.biz_email = bizprofile.__x_email;
								singleObj.biz_website = bizprofile.__x_website;
							}
						});
					}));
				}
			} catch(e) {
				console.log(e);
			}
		});
		return promises;
	}

	function fromIndexChats_latest(params, index, is_past_participant, isApprovalRequest, source, sourceName) {
		var listOfObjects = fromIndexChats0(index, is_past_participant, isApprovalRequest, source, sourceName);
		// var promiess = updateBizProfiles(listOfObjects);

		var filename = 'country';
		if (params) {
			if (params.country_name)
				filename = params.country_name;
			else if (params.filename)
				filename = params.filename;
		}

		var promises = [];
		var bze_value = document.getElementById('biz_email').checked;
		var bzw_value = document.getElementById('biz_website').checked;
		if (!bze_value && !bzw_value) {
			saveGroupOrBroadcast(filename, listOfObjects);
			return;
		}
		listOfObjects && listOfObjects.forEach(async singleObj => {
			try {
				if (singleObj.is_business) {
					var wid = Store.WidFactory.createWid(singleObj.id);
					promises.push(Store.BusinessProfileCollection.fetchBizProfile(wid));
				}
			} catch(e) {
				console.log(e);
			}
		});
		Promise.all(promises).then((objects) => {
			objects && objects.forEach(bizprofile => {
				if (bizprofile) {
					var filters = listOfObjects.filter(m => m.id == bizprofile.__x_id);
					if (filters && filters instanceof Array) {
						filters[0].biz_email = bizprofile.__x_email;
						filters[0].biz_website = bizprofile.__x_website;
					}
				}
			});
			saveGroupOrBroadcast(filename, listOfObjects);
		});
	}

	function isItNotToBeIncluded(key) {
		if (!key)
			return true;
		return key.__x_contact && key.__x_contact.__x_phoneNumber && key.__x_contact.__x_phoneNumber.server == 'lid';
	}

	function fromIndexChats(params, index, is_past_participant, isApprovalRequest, source, sourceName) {
		var listOfObjects = [];
		if(!index || index.length == 0)
			return;

		for (var i = 0; i < index.length; i++) {
			var key = index[i];

			try {
				if (isItNotToBeIncluded(key)){
					continue;
				}

				if (key) {
					var singleObj = {};
					var contactObj = key;
					if (key.__x_contact)
						contactObj = key.__x_contact;
					if (contactObj.__x_id && contactObj.__x_id.user.length < 18) {	
						if (contactObj.__x_phoneNumber) {
							singleObj.phone_number = "+" + contactObj.__x_phoneNumber.user;	
						} else {
							singleObj.phone_number = "+" + contactObj.__x_id.user;
						}
						singleObj.id = contactObj.__x_id;
						singleObj.country_code = "+" + getCC(singleObj.phone_number);
						if (contactObj.__x_isMyContact)
							singleObj.is_my_contact = contactObj.__x_isMyContact;
						else if (contactObj.__x_name) {
							singleObj.is_my_contact = true;
						}
						if(singleObj.is_my_contact)
							singleObj.saved_name = contactObj.__x_name;
						singleObj.public_name = contactObj.__x_pushname || contactObj.__x_name;
						if (contactObj.__x_verifiedName != null && contactObj.__x_verifiedName != undefined)
							singleObj.public_name = contactObj.__x_verifiedName;
						singleObj.is_business = contactObj.isBusiness;
						singleObj.is_blocked = contactObj.isContactBlocked;
						singleObj.labels = getLblName(contactObj.labels);
						singleObj.is_admin = key.isAdmin;
						if(source)
							singleObj.source = source;
						if(sourceName)
							singleObj.source_name = sourceName;	
						if(is_past_participant)
							singleObj.is_past_participant = 'TRUE';
						if (isApprovalRequest)
							singleObj.has_pending_request_to_join = 'TRUE';
						var msg = contactObj.msgs;
						if(msg) {
							try {
								singleObj.last_msg_text = msg.__x_text;
								singleObj.last_msg_date = new Date(msg.t).toString();
								singleObj.last_msg_type = msg.__x_id && msg.__x_id.fromMe != true ? 'Outgoing' : 'Incoming';
								singleObj.last_msg_status = msg.__x_hasUnread ? true : false;
							} catch(e) {}
						} else
							getlastmsg(contactObj, singleObj);
			
						if(!contactObj.isMe)
							listOfObjects.push(singleObj);
					}
				}
			} catch(e) {
				console.log(e);
			}
		};

		var uniqueArray = []
		try {
			uniqueArray = listOfObjects.filter((value, index) => {
				const _value = JSON.stringify(value);
				return index === listOfObjects.findIndex(obj => {
				return JSON.stringify(obj) === _value;
				});
			});
		} catch(e) {
		}
		listOfObjects = null, index = null;
		return uniqueArray;
	}

	function isGroup(contactObj) {
		if (!contactObj || !contactObj.__x_id || contactObj.__x_id.server != 'g.us')
			return false;
		return contactObj.__x_id.user.length >=18;
	}

	function isUser(chatObj) {
		if (!chatObj || chatObj.__x_isGroup || !chatObj.__x_id || !chatObj.__x_id.server || chatObj.__x_id.server != 'c.us')
			return false;
		return true;
	}

	function getLblName(lbla) {
		if(!lbla)
			return '';
		var lbln = [];
		try {
			lbla.forEach(function(l){
				var lbl = Store.Label.get(l);
				lbl & lbln.push(lbl.name);
			});
			return lbln.toString();
		} catch(e) {
			console.log('WA: exception at getLblName for lbla = ' + lbla.toString() + ". " + e.message);
			return '';
		}
	}

	function saveGroupOrBroadcast(groupName, jsonData) {
		if(groupName === undefined) {
			groupName = "GroupName";
		}

		var tl = " \t\t\t\t\t";
		var data = [["Country Code", "Phone Number \t\t\t"]];
		var sn_value = document.getElementById('saved_name').checked;
		var pdn_value = document.getElementById('public_name').checked;
		var ibsns_value = document.getElementById('is_business').checked;
		var iblc_value = document.getElementById('is_blocked').checked;
		var iao_value = document.getElementById('include_admins').checked;
		var lbl_value = document.getElementById('labels').checked;
		var isc_value = document.getElementById('saved_contacts').checked;
		var pprts_value = document.getElementById('past_participants').checked;
		var lmt_value = document.getElementById('last_msg_text').checked;
		var lmd_value = document.getElementById('last_msg_date').checked;
		var lms_value = document.getElementById('last_msg_status').checked;
		var lmty_value = document.getElementById('last_msg_type').checked;
		var rtj_value = document.getElementById('requested_to_join').checked;
		var bze_value = document.getElementById('biz_email').checked;
		var bzw_value = document.getElementById('biz_website').checked;

		var wpxa = [{wpx:170}, {wpx:230}];
		if(sn_value) {
			wpxa.push({wpx:250});
			data[0].push('Saved Name' + tl);
		}
		if(pdn_value) {
			wpxa.push({wpx:300});
			data[0].push('Public Display Name' + tl);
		}
		if(ibsns_value) {
			wpxa.push({wpx:150});
			data[0].push('Is Business?');
		}
		if(iblc_value) {
			wpxa.push({wpx:150});
			data[0].push('Is Blocked?');
		}
		if (iao_value) {
			wpxa.push({wpx:150});
			data[0].push('Is Admin?');
		}
		if(lbl_value) {
			wpxa.push({wpx:220});
			data[0].push('Contact Labels' + tl);
		}
		if(jsonData && jsonData.length > 1 && jsonData[0] && jsonData[0].source) {
			wpxa.push({wpx:500});
			data[0].push(jsonData[0].source + '_Name' + tl);
		}
		if(isc_value) {
			wpxa.push({wpx:200});
			data[0].push('Is My Contact?');
		}
		if(pprts_value) {
			wpxa.push({wpx:250});
			data[0].push('Is Past Participant?');
		}
		if(rtj_value) {
			wpxa.push({wpx:350});
			data[0].push('Has Pending Request to Join?');
		}
		if(lms_value) {
			wpxa.push({wpx:250});
			data[0].push('Has unread chats?');
		}
		if(lmty_value) {
			wpxa.push({wpx:250});
			data[0].push('Last Message Type');
		}
		if(lmd_value) {
			wpxa.push({wpx:550});
			data[0].push('Last Message Date');
		}
		if(lmt_value) {
			wpxa.push({wpx:250});
			data[0].push('Last Message');
		}
		if(bze_value) {
			wpxa.push({wpx:700});
			data[0].push('Business Email' + tl);
		}
		if(bzw_value) {
			wpxa.push({wpx:1000});
			data[0].push('Business Website' + tl);
		}

		var l = jsonData ? jsonData.length : 0;
		var wau_fbp = localStorage['wdpayChatFolders'];
		if(wau_fbp != 'true' && l > 10) {
			l = 10;
		}
		for (var i = 0; i < l; i++){
			try {
				var obj = jsonData[i], entry = [];
				if (!obj)
					continue;
				if (!iao_value && obj['is_admin'])
					continue;

				entry.push(obj['country_code']);
				entry.push(obj['phone_number']);
				if(sn_value)
					entry.push(obj['saved_name']);
				if(pdn_value)
					entry.push(obj['public_name']);
				if(ibsns_value)
					entry.push(obj['is_business']);
				if(iblc_value)
					entry.push(obj['is_blocked']);
				if (iao_value)
					entry.push(obj['is_admin']);
				if(lbl_value)
					entry.push(obj['labels']);
				if(obj.source)
					entry.push(obj['source_name']);
				if(isc_value)
					entry.push(obj['is_my_contact']);
				if(pprts_value)
					entry.push(obj['is_past_participant']);
				if(rtj_value)
					entry.push(obj['has_pending_request_to_join']);
				if(lms_value)
					entry.push(obj['last_msg_status']);
				if(lmty_value)
					entry.push(obj['last_msg_type']);
				if(lmd_value)
					entry.push(obj['last_msg_date']);
				if(lmt_value)
					entry.push(obj['last_msg_text']);
				if(bze_value)
					entry.push(obj['biz_email']);
				if(bzw_value)
					entry.push(obj['biz_website']);


				data.push(entry);
			} catch(e) {
				console.log(e);
			}
		}
		try {
			if (!jsonData || jsonData.length == 0 && data) { 
				data.push(['Selected choice (group / broadcast / label / country): {' + groupName + '} do not have any data. Please choose different one']);
			}
		} catch (e) {

		}
		if(wau_fbp != 'true' && data.length >= 11) {
			data = data.slice(0, 11);
			data.push([atob('T25seSBsaW1pdGVkIHJvd3MgYXJlIGF2YWlsYWJsZSBhcyB5b3UgYXJlIHVzaW5nIEZyZWUgVmVyc2lvbi4gU3Vic2NyaWJlIG5vdyB0byBnZXQgZnVsbCBsaXN0')]);
		}

		var ws_name = "WA-Download Group Phone Numbers";
		var wb = new Workbook(), ws = sheet_from_array_of_arrays(data, undefined, wpxa, wau_fbp);

		/* add worksheet to workbook */
		wb.SheetNames.push(ws_name);
		wb.Sheets[ws_name] = ws;
		var wbout = XLSX.write(wb, {bookType:'xlsx', bookSST:false, type: 'binary'});

		try {
			saveAs(new Blob([s2ab(wbout)],{type:"application/octet-stream"}), groupName + ".xlsx");
		} catch(e) {
			groupName = replaceSpecial(groupName);
			saveAs(new Blob([s2ab(wbout)],{type:"application/octet-stream"}), groupName + ".xlsx");
			console.log('exception while saving the data, trying again');
		}
	}

	function replaceSpecial(str) {
		try {
			return str.replace(/[^\x00-\xFF]/g, "");
		} catch(e) {
			console.log('exception with name replace, trying again');
		}
	};

	function broadcastAlert() {
		Swal.fire({
			position: "center",
			icon: "warning",
			title: "Please Read Instructions",
			confirmButtonText: "I Understand",
			html: "<p style='text-align: left'>As you may know, WhatsApp no longer supports broadcasts on the Web, limiting them to mobile devices." +
			" Our team has made best efforts to capture broadcast info from the Web." +
			"<br><br>Please follow the guidelines below to download your broadcast lists.</p>" + 
			"<p style='text-align: left'><br><br> 1. First, Send a Message to the broadcast list you want to download" + 
			"<br><br> 2. Launch the App - Select the broadcast list you want to download from dropdown" + 
			"<br><br> 3. Click Download(Full version) button" +
			"<br><br> 4. Provide the message you just sent and the name of the broadcast list. </p>",
		});
	}

	function loadMeta(groupChoice) {
		if(!Store || !Store.Chat) {
			getStore();
		}
		var gmodels = [], ops = [], allOp = {};
		if(groupChoice == 'from_groups') {
			gmodels = Store.GroupMetadata._models;
			allOp = {'label': 'All groups', 'value': 'all_groups', 'special': true};
		} else if(groupChoice == 'from_broadcasts') {
			gmodels = Store.GroupMetadata._models.filter(function(g) {
				return g.__x_id.server == 'broadcast';
			});
			broadcastAlert();
			// allOp = {'label': 'All broadcasts', 'value': 'all_broad', 'special': true};
		} else if(groupChoice == 'from_labels' || groupChoice == 'from_groups_labels') {
			gmodels = Store.Label._models;
			allOp = {'label': 'All labels', 'value': 'all_labels', 'special': true};
		} else if(groupChoice == 'from_countries') {
			// allOp = {'label': 'All countries', 'value': 'all_cc'};
		} else if(groupChoice == 'from_contacts' || groupChoice == 'from_chats') {
			gmodels = [{'label': 'Having un-read message(s)', 'value': 'with_unread_msgs'},
						{'label': 'Having NO un-read messages', 'value': 'with_no_unread_msgs'},
						{'label': 'All chats', 'value': 'all_chats', 'special': true}];
		}

		if(gmodels && (groupChoice == 'from_groups' || groupChoice == 'from_broadcasts')) {
			for(var i = 0; i < gmodels.length; i++) {
				try {
					if(gmodels[i].__x_isParentGroup)
						continue;
					var gobj = {}, subject = getSubject(gmodels[i]);
					gobj['label'] = subject;
					gobj['value'] = gmodels[i].__x_id._serialized;
					if(i == 0 && groupChoice != 'from_broadcasts') {
						gobj['selected'] = true;
					}
					ops.push(gobj);
				} catch(e) {}
			}
		} else if(gmodels && (groupChoice == 'from_labels' || groupChoice == 'from_groups_labels')) {
			for(var i = 0; i < gmodels.length; i++) {
				var gobj = {};
				gobj['label'] = gmodels[i].__x_name;
				gobj['value'] = gmodels[i].__x_id;
				if(i == 0)
					gobj['selected'] = true;
				ops.push(gobj);
			}
		} else if(groupChoice == 'from_countries') {
			var i = 0;
			for (let x in cc) {
				var gobj = {};
				gobj['label'] = cc[x];
				gobj['value'] = x;
				if(i++ == 0)
					gobj['selected'] = true;
				ops.push(gobj);
			}
		} else if(groupChoice == 'from_contacts' || groupChoice == 'from_chats') {
			for(var i = 0; i < gmodels.length; i++) {
				if(i == 0)
					gmodels[i].selected = true;
				ops.push(gmodels[i]);
			}
		}

		ops.push(allOp);
		typeChoice.enable();
		typeChoice.removeActiveItems();
		typeChoice.setChoices(ops, 'value', 'label', true);
	}

	function loadGUtilsMeta(gutilsFirstChoice) {
		if (!Store || !Store.Chat) {
			getStore();
		}
		var gmodels = [],lmodels = [], ops = [], labels = [];
		if (gutilsFirstChoice == 'gutils_gwc') {
			gmodels = Store.GroupMetadata._models;
			lmodels = Store.Label._models;
			// ops.push({'label': 'Add to All groups', 'value': 'all_groups', 'special': true});
		}
		if (gutilsFirstChoice == 'gutils_gwc') {
			if (gmodels) {
				for(var i = 0; i < gmodels.length; i++) {
					try {
						if(gmodels[i].__x_isParentGroup || gmodels[i].__x_owner != me)
							continue;
						var gobj = {};
						gobj['label'] = gmodels[i].__x_subject;
						gobj['value'] = gmodels[i].__x_id._serialized;
						if(i == 0) {
							// gobj['selected'] = true;
						}
						ops.push(gobj);
					} catch(e) {}
				}
			}
			if (lmodels) {
				for(var i = 0; i < lmodels.length; i++) {
					var label = {};
					label['label'] = lmodels[i].__x_name;
					label['value'] = lmodels[i].__x_id;
					if(i == 0)
						label['selected'] = true;
					labels.push(label);
				}
			}
		}
		gnameChoices.setChoices(ops, 'value', 'label', true);
		labelChoices.setChoices(labels, 'value', 'label', true);
	}

	function changeEventForGroup() {
		var val = this.value;
		colsLoad(val);
		loadMeta(val);
		document.getElementById('select_all').checked = false;
		document.getElementById('dwnsf_widget').innerHTML = '';
		wadgc_select();
	}

	async function changeEventForType() {
		var groupVal = document.getElementById('wadgc_group')?.value;
		if (groupVal == 'from_broadcasts') {
			formValues = await Swal.fire({
				title: "Multiple inputs",
				html: `
				  <input id="swal-input1" class="swal2-input" placeholder="Enter the Broadcast name">
				  <input id="swal-input2" class="swal2-input" placeholder="Enter the Message Sent to the Broadcast list">
				`,
				focusConfirm: false,
				preConfirm: () => {
				  return [
					document.getElementById("swal-input1").value,
					document.getElementById("swal-input2").value
				  ];
				}
			  });
			if (!formValues) {
				typeChoice.removeActiveItems();
			}
		}
	}

	function gutils_createGroup() {
		var gutilsFirst = document.querySelector('#wadgc_gutils_first');
		var selectValue = gutilsFirst && gutilsFirst.options && gutilsFirst.options[0].value;

		var displayOps = [];
		var allOptionalOps = ['wadgc_gutils_gname_container', 'wadgc_gutils_label_container', 'gutils_give_numbers']; 
		if (selectValue == 'gutils_gwc') {
			displayOps.push('wadgc_gutils_gname_container', 'wadgc_gutils_label_container');
		} else if (selectValue == 'gutils_gwnf') {
			displayOps.push('wadgc_gutils_gname_container', 'gutils_give_numbers');
		}
		allOptionalOps.filter(function(e) {
			if (displayOps.indexOf(e) > -1) {
				document.getElementById(e).style.display = 'table';
			} else {
				document.getElementById(e).style.display = 'none';
			}
		});
		
	}

	function getElementValueById(id) {
		var element = document.getElementById(id);
		if (element && element.value) {
			return element.value;
		}
		return undefined;
	}


	function createGroupFromLabels(existingGnames, gname, selectedLabels) {
		if (!existingGnames && !gname) {
			alert('Please choose an existing group OR Enter new group name');
			return;
		}

		try {
			var listOfObjects = [];
			var values = [];
			for(var i = 0; i < selectedLabels.length; i++) {
				var id = selectedLabels[i].value;
				var index = Store.Chat.filter((chat) => chat.labels && chat.labels.includes('' + id));
				if (index && index.length != 0) {
					index.forEach(element => {
						if (element.__x_isUser)
							listOfObjects = listOfObjects.concat(element.__x_id._serialized);
					});
				}
			}
			if (existingGnames && existingGnames.length != 0)
				addParticipants(existingGnames, listOfObjects);
			if (gname)
				Store.GroupUtils.createGroup(gname, listOfObjects.map(t=>Store.WidFactory.createWid(t)));
		} catch (e) {
			console.log(e);
		}
	}

	function getValuesFromSelectElement(next) {
		if (!next || !next.options)
			return;
		var valueList = [];
		var n = next.options;
		for (var i = 0; i < n.length; i++) {
			valueList.push(n[i].value);
		}
		return valueList;
	}
	function createGroup() {
		try {
			var gname = getElementValueById('gutils_nw_group');
			var glabels = getElementValueById('gutils_nw_group_label');
			var file = getElementValueById('phnotempfile_base64');
			var pnos = getElementValueById('gutils_phnos');
			var existinGName = document.getElementById('wadgc_gutils_gname');
			var selectedGroups = getValuesFromSelectElement(existinGName);

			var chooseFirst = getElementValueById('wadgc_gutils_first');
			if (chooseFirst && chooseFirst == 'gutils_gwc') {
				var selectE = document.getElementById('wadgc_gutils_lname');
				var selectedLabels;
				if (selectE)
					selectedLabels = selectE.options;
				if (selectedGroups.length == 0 && !gname) {
					alert('Please choose an existing group OR Enter new group name');
					return;
				}
				if (selectedGroups.length != 0 && gname) {
					alert('Please choose either existing group OR New group name');
					return;
				}
				if (!selectedLabels) {
					alert('You should choose an existing LABEL name');
					return;
				}
				createGroupFromLabels(selectedGroups, gname, selectedLabels);
				return;
			}
			if (!gname) {
				alert('Please enter group name');
				return;
			}
			if(!file && !pnos) {
				alert('Please upload a file Or enter phone numbers');
				return;
			}
			var cnrmtext = "Please confirm the entered data ... <br/> Group name=" + gname;
			if(glabels) {
				cnrmtext += ', group labels=' + glabels;
			}
			Swal.fire({
				title: 'Create Group',
				html: cnrmtext,
				showCloseButton: true,
				showDenyButton: true,
				confirmButtonText: 'Proceed',
				denyButtonText: 'Cancel',
				customClass: {
					actions: 'my-actions',
					confirmButton: 'sbtn btn-success order-3',
					denyButton: 'swal2-deny order-1 swal2-styled',
				},
				heightAuto: false
			}).then((result) => {
				if (result.isConfirmed) {
					gdesc = 'This group is created using WA-Download Group Phone Numbers';
					phnos = ['919100916479'];
					createGroup0(gname, gdesc, glabels, phnos);
				} else if (result.dismiss === Swal.DismissReason.cancel) {
					
				} else if (result.isDenied) {
					
				}
			});
		} catch(e) {}
	}

	function createGroup0(name, desc, glbls, phnos) {
		var lables = [];
		if (glbls) {
			try {
				labels.push(glbls.split(','));
			} catch(e) {}
		}
		var numbers = [];
		if (phnos) {
			try {
				numbers = phnos.split(',').forEach(n => n + '@c.us');
			} catch(e){}
		}
		if (Store && Store.Wap && Store.Wap.createGroup && Store.WidFactory) {
			try {
				Store.Wap.createGroup(name, numbers.map(t=>Store.WidFactory.createWid(t)));
			} catch(e) {
				alert(e);
			}
		}
	}

	var addParticipant = async function (idGroup, idParticipant) {
		try {
			const chat = Store.Chat.get(idGroup);
			const add = Store.Contact.get(idParticipant);
			await Store.GroupParticipants.addParticipants(chat, [add]);
			return true;
		} catch(e) {
			return false;
		}
	}

	var addParticipants = async function (idNames, idArray) {
		try {
			var groupList = [];
			idNames.forEach(async g => {
				var chat = Store.Chat.get(g);
				var data2 = Store.GroupParticipants.addParticipants(chat, idArray);
				var data = await addParticipantsCore(chat, idArray);
				console.log(data);
			});
			groupList.forEach(chat => {
				idArray.forEach(id => {
					try {
						Store.GroupParticipants.addParticipants(chat, id);
					} catch(e) {
						console.log('Problem occuerred while adding Participant: ' + id + ', to group: ' + idGroup);
					}
				});
			});
			return true;
		} catch(e) {
			return false;
		}
	}

	var addParticipantsCore = async function(chat, participantIds, options = {}) {
			var groupId = chat.__x_id;
		
			const { sleep = [250, 500], autoSendInviteV4 = true, comment = '' } = options;
			const groupWid = Store.WidFactory.createWid(groupId);
			const group = await Store.Chat.find(groupWid);
			!Array.isArray(participantIds) && (participantIds = [participantIds]);

			let participantsToAdd = await Promise.all(participantIds.map(async p => {
				const wid = Store.WidFactory.createWid(p);
				return await Store.Contact.find(wid);
			}));

			const participantData = {};

			const addParticipantResultCodes = {
				default: 'An unknown error occupied while adding a participant',
				isGroupEmpty: 'AddParticipantsError: You can\'t add a participant to an empty group',
				iAmNotAdmin: 'AddParticipantsError: You have no admin rights to add a participant to a group',
				200: 'The participant was added successfully',
				403: 'The participant can be added by sending private invitation only',
				408: 'You cannot add this participant because they recently left the group',
				409: 'The participant is already a group member',
				417: 'The participant can\'t be added to the community. You can invite them privately to join this group through its invite link',
				419: 'The participant can\'t be added because the group is full'
			};

			const groupMetadata = group.groupMetadata;
			const groupParticipants = groupMetadata?.participants;

			if (!groupParticipants) {
				return addParticipantResultCodes.isGroupEmpty;
			}

			if (!groupParticipants.canAdd()) {
				return addParticipantResultCodes.iAmNotAdmin;
			}

			const _getSleepTime = (sleep) => {
				if (!Array.isArray(sleep) || sleep.length === 2 && sleep[0] === sleep[1]) {
					return sleep;
				}
				if (sleep.length === 1) {
					return sleep[0];
				}
				(sleep[1] - sleep[0]) < 100 && (sleep[0] = sleep[1]) && (sleep[1] += 100);
				return Math.floor(Math.random() * (sleep[1] - sleep[0] + 1)) + sleep[0];
			};

			for (const participant of participantsToAdd) {
				const participantId = participant.id._serialized;

				participantData[participantId] = {
					code: undefined,
					message: undefined,
					isInviteV4Sent: false
				};

				if (groupParticipants.some(p => p.id._serialized === participantId)) {
					participantData[participantId].code = 409;
					participantData[participantId].message = addParticipantResultCodes[409];
					continue;
				}

				const rpcResult = await getAddParticipantsRpcResult(groupMetadata, groupWid, participant.id);
				const rpcResultCode = rpcResult.code;

				if (rpcResultCode === 403) {
					Store.ContactCollection.gadd(participant.id, { silent: true });
				}

				participantData[participantId].code = rpcResultCode;
				participantData[participantId].message = rpcResultCode === -1
					? rpcResult.message
					: addParticipantResultCodes[rpcResultCode] || addParticipantResultCodes.default;

				if (autoSendInviteV4 && rpcResultCode === 403) {
					let userChat, isInviteV4Sent = false;

					if (rpcResult.name === 'ParticipantRequestCodeCanBeSent' &&
						(userChat = await Store.Chat.find(participant.id))) {
						const groupName = group.formattedTitle || group.name;
						const res = await Store.GroupInviteV4.sendGroupInviteMessage(
							userChat,
							group.id._serialized,
							groupName,
							rpcResult.inviteV4Code,
							rpcResult.inviteV4CodeExp,
							comment
							// await window.WWebJS.getProfilePicThumbToBase64(groupWid)
						);
						isInviteV4Sent = res === 'OK';
					}

					participantData[participantId].isInviteV4Sent = isInviteV4Sent;
				}

				sleep && participantsToAdd.length > 1 &&
					await new Promise(resolve => setTimeout(resolve, _getSleepTime(sleep)));
			}

			return participantData;
	}

	var getAddParticipantsRpcResult = async (chatMetadata, chatWid, participantWid) => {
		const participantLidArgs = chatMetadata?.isLidAddressingMode ?
			{
				phoneNumber: participantWid,
				lid: Store.LidManipulations.getCurrentLid(participantWid)
			} :
			{
				phoneNumber: participantWid
			};

		const iqTo = Store.WidToJid.widToGroupJid(chatWid);

		const participantArgs =
			participantLidArgs.lid ?
			[{
				participantJid: Store.WidToJid.widToUserJid(participantLidArgs.lid),
				phoneNumberMixinArgs: {
					anyPhoneNumber: Store.WidToJid.widToUserJid(participantLidArgs.phoneNumber)
				}
			}] :
			[{
				participantJid: Store.WidToJid.widToUserJid(participantLidArgs.phoneNumber)
			}];

		let result, participant;
		const data = {
			name: undefined,
			code: undefined,
			message: undefined,
			inviteV4Code: undefined,
			inviteV4CodeExp: undefined
		};

		try {
			result = await Store.GroupUtils.sendAddParticipantsRPC({
				participantArgs,
				iqTo
			});
			[participant] = result.value.addParticipant;
		} catch (err) {
			data.code = -1;
			data.message = 'SmaxParsingFailure: failed to parse the response of <AddParticipants>';
			return data;
		}

		if (result.name === 'AddParticipantsResponseSuccess') {
			const participantMixins = participant.addParticipantsParticipantMixins;
			const code = participantMixins?.value.error ?? '200';
			data.name = participantMixins?.name;
			data.code = +code;
			data.inviteV4Code = participantMixins?.value.addRequestCode;
			data.inviteV4CodeExp = participantMixins?.value.addRequestExpiration?.toString();
		} else if (result.name === 'AddParticipantsResponseClientError') {
			const {
				code: code,
				text: message
			} = result.value.errorAddParticipantsClientErrors.value;
			data.code = +code;
			data.message = message;
		} else if (result.name === 'AddParticipantsResponseServerError') {
			const {
				code: code,
				text: message
			} = result.value.errorServerErrors.value;
			data.code = +code;
			data.message = message;
		}

		return data;
	};

	function colsLoad(val) {
		var dos = document.evaluate("//div[@id='option_main']//input", document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
		var dos, cos = [], eos = [BZE, BZW];
		if(val == 'from_contacts') {
			cos.push(CC, PHN, SN, PN);
			eos.push(LMT, LMD, LMS, LMTY, IBS, IBL, LBL);
		} else if (val == 'from_chats') {
			cos.push(CC, PHN, SN, PN);
			eos.push(LMT, LMD, LMS, LMTY, IBS, IBL, LBL, ISC);
		} else if (val == 'from_groups') {
			cos.push(CC, PHN, SN, PN, IAO);
			eos.push(IBS, LMD, LMS, LMTY, LMT, IBL, LBL, ISC, PPRTS, RTJ, IAO);
		} else if (val == 'from_broadcasts') {
			cos.push(CC, PHN, SN, PN);
			eos.push(IBS, IBL, LBL);
		} else if (val == 'from_labels') {
			cos.push(CC, PHN, SN, PN);
			eos.push(LMT, LMD, LMS, LMTY, IBS, IBL, LBL, ISC);
		} else if (val == 'from_groups_labels') {
			cos.push(CC, PHN, SN, PN, IAO);
			eos.push(LMT, LMD, LMS, LMTY, IBS, IBL, LBL, ISC, RTJ, IAO);
		} else if (val == 'from_countries') {
			cos.push(CC, PHN, SN, PN);
			eos.push(LMT, LMD, LMS, LMTY, IBS, IBL, LBL, ISC);
		}
		despecific(dos, cos, eos);
	}

	function getMe() {
		try {
			return Store.User.getMaybeMeUser();
		} catch(e) {
			console.log(e);
		}
	}

	function getMyInfo() {
		try {
			if(Store && Store.Contact && Store.User) {
				var contact = Store.Contact._models;
				var me = getMe();
				var youAre = contact.filter((chat) => chat.__x_id.user == me.user);
				var you, contact = null, me = null;
				if(youAre && youAre.length == 1)
					you = youAre[0];
				if (you) {	
					var a = document.createElement('a');
					var name = you.__x_pushname || you.verifiedName;
					if(name && name.length > 20) {
						name = name.substring(0, 20);
					}
					a.innerHTML = name + ' : ' + you.__x_id.user;
					var ph = you.__x_id.user ? you.__x_id.user : '';
					a.href = "whatsapp://send?phone=" + ph;
					a.className = 'private_notes';
					document.getElementById('account_info').appendChild(a);
				}
			}	
		} catch(e) {
			//
		}
	}

	function despecific(dos, cos, eos) {
		if(dos) {
			for(var i = 0; i < dos.snapshotLength; i++) {
				dos.snapshotItem(i).checked = false;
				dos.snapshotItem(i).disabled = true;
				dos.snapshotItem(i).color = 'grey';
			}
		}
		if(cos) {
			for(var i = 0; i < cos.length; i++) {
				document.getElementById(cos[i]).checked = true;
				document.getElementById(cos[i]).disabled = false;
			}
		}
		if(eos) {
			for(var i = 0; i < eos.length; i++) {
				document.getElementById(eos[i]).disabled = false;
			}
		}
	}

	function selectAll() {
		var sa = document.getElementById('select_all');
		for(var i = 0; i < COLUMNS.length; i++) {
			var el = document.getElementById(COLUMNS[i]);
			if(sa.checked) {
				if(el.disabled == false)
					el.checked = true;
			} else {
				if(el.disabled == false)
					el.checked = false;
			}
		}
	}

	function getSubject(gmodel) {
		if (!gmodel)
			return;
		var subject = '';
		try {
			subject = gmodel.__x_formattedTitle;
			if (!subject)
				subject = gmodel.__x_subject;;

			if(gmodel.__x_groupType !== 'DEFAULT' && gmodel.__x_groupType !== 'SUBGROUP')
				subject += ' - Community';
			else if(gmodel.__x_groupType === 'SUBGROUP')
				subject += ' - Sub Group';

			try {
				if (gmodel.__x_id.server == 'broadcast') {
					var bcontext;
					if (gmodel._events['all'] && gmodel._events['all'].length > 0 && gmodel._events['all'][1].context)
						bcontext = gmodel._events['all'][1].context;
					if (bcontext) {
						var blabels = bcontext.__x_labels;
						if (Store.Label._index && blabels && blabels.length > 0) {
							subject = Store.Label._index[blabels[0]] ? Store.Label._index[blabels[0]].__x_name : '';
						}
					}
					if (bcontext.__x_formattedTitle)
						subject = bcontext.__x_formattedTitle;
					if (!subject && bcontext.__x_name)
						subject = bcontext.__x_name;
				}
			} catch(e) {console.log('issue occured while getting name from broadcast labels')};
		} catch(e) {
			console.log('exception with subject fetching', e);
		}

		return subject;
	}

	function getTextMsgLink(singleObj, msg) {
		try {
			var name = singleObj.saved_name;
			if (!name)
				name = singleObj.public_name;
			msg = msg.replace('{name}', name);
			var link = 'https://web.whatsapp.com/send/?phone=' + singleObj.phone_number;
			if (msg)
				link += '&text=' + encodeURI(msg);
			return link;
		} catch(e) {
		}
	}

	async function addParticipants(participantIds, options = {}) {
        return (async (groupId, participantIds, options) => {
            const { sleep = [250, 500], autoSendInviteV4 = true, comment = '' } = options;
            const participantData = {};

            !Array.isArray(participantIds) && (participantIds = [participantIds]);
            const groupWid = Store.WidFactory.createWid(groupId);
            const group = await Store.Chat.find(groupWid);
            const participantWids = participantIds.map((p) => Store.WidFactory.createWid(p));

            const errorCodes = {
                default: 'An unknown error occupied while adding a participant',
                isGroupEmpty: 'AddParticipantsError: The participant can\'t be added to an empty group',
                iAmNotAdmin: 'AddParticipantsError: You have no admin rights to add a participant to a group',
                200: 'The participant was added successfully',
                403: 'The participant can be added by sending private invitation only',
                404: 'The phone number is not registered on WhatsApp',
                408: 'You cannot add this participant because they recently left the group',
                409: 'The participant is already a group member',
                417: 'The participant can\'t be added to the community. You can invite them privately to join this group through its invite link',
                419: 'The participant can\'t be added because the group is full'
            };

            await Store.GroupMetadata.queryAndUpdate(groupWid);
            const groupMetadata = group.groupMetadata;
            const groupParticipants = groupMetadata?.participants;

            if (!groupParticipants) {
                return errorCodes.isGroupEmpty;
            }

            if (!group.iAmAdmin()) {
                return errorCodes.iAmNotAdmin;
            }

            const _getSleepTime = (sleep) => {
                if (!Array.isArray(sleep) || sleep.length === 2 && sleep[0] === sleep[1]) {
                    return sleep;
                }
                if (sleep.length === 1) {
                    return sleep[0];
                }
                (sleep[1] - sleep[0]) < 100 && (sleep[0] = sleep[1]) && (sleep[1] += 100);
                return Math.floor(Math.random() * (sleep[1] - sleep[0] + 1)) + sleep[0];
            };

            for (const pWid of participantWids) {
                const pId = pWid._serialized;

                participantData[pId] = {
                    code: undefined,
                    message: undefined,
                    isInviteV4Sent: false
                };

                if (groupParticipants.some(p => p.id._serialized === pId)) {
                    participantData[pId].code = 409;
                    participantData[pId].message = errorCodes[409];
                    continue;
                }

                if (!(await Store.QueryExist(pWid))?.wid) {
                    participantData[pId].code = 404;
                    participantData[pId].message = errorCodes[404];
                    continue;
                }

                const rpcResult =
                    await window.WWebJS.getAddParticipantsRpcResult(groupMetadata, groupWid, pWid);
                const { code: rpcResultCode } = rpcResult;

                participantData[pId].code = rpcResultCode;
                participantData[pId].message =
                    errorCodes[rpcResultCode] || errorCodes.default;

                if (autoSendInviteV4 && rpcResultCode === 403) {
                    let userChat, isInviteV4Sent = false;
                    Store.ContactCollection.gadd(pWid, { silent: true });

                    if (rpcResult.name === 'ParticipantRequestCodeCanBeSent' &&
                        (userChat = await Store.Chat.find(pWid))) {
                        const groupName = group.formattedTitle || group.name;
                        const res = await Store.GroupInviteV4.sendGroupInviteMessage(
                            userChat,
                            group.id._serialized,
                            groupName,
                            rpcResult.inviteV4Code,
                            rpcResult.inviteV4CodeExp,
                            comment,
                            await window.WWebJS.getProfilePicThumbToBase64(groupWid)
                        );
                        isInviteV4Sent = compareWwebVersions(window.Debug.VERSION, '<', '2.2335.6')
                            ? res === 'OK'
                            : res.messageSendResult === 'OK';
                    }

                    participantData[pId].isInviteV4Sent = isInviteV4Sent;
                }

                sleep &&
                    participantWids.length > 1 &&
                    participantWids.indexOf(pWid) !== participantWids.length - 1 &&
                    (await new Promise((resolve) => setTimeout(resolve, _getSleepTime(sleep))));
            }

            return participantData;
        }, this.id._serialized, participantIds, options);
	}

	promisesgetter = function() {
		var a = document.querySelectorAll("script");
		for (i = 0; i < a.length; i++) a[i].src.indexOf("/app") > 0
	};
	promisesgetter(), window.setTimeout(promisesgetter, 1e4);

	function loadHTML() {
		return '<div id="wadgc_main" style="overflow-y:scroll;overflow-x:scroll;width:100%;height:100%;z-index:99999999;position:absolute;background:#fff;display:block;left:0;direction:ltr"><header id="wa_send_bulk_messages_header" class="_3fs0K tab" style="margin-top:0"><div class="_3V5x5"><button class="tablinks activeBtn" id="tab1" name="tab">Download Numbers</button></div><div class="_3V5x5"><button class="tablinks deactiveBtn" id="tab2" name="tab">Our Other Products</button></div></header><div id="group_utils" tab="Group Utils" class="tabcontent" style="display:none;border:none"><span style="position:absolute;top:9%;right:1%;text-align:right"><a href="https://bit.ly/whatsapp_marketing_tool" target="_blank"><image id="image0" width="25%" height="25%" x="0" y="0" href="" class="image0"></image><b id="app_version" style="font-size:13px;display:block;margin-top:5px"></b></a><br></span></div><div class="container" style="padding-left:0!important;padding-right:4%!important"><div id="tab1_text" tab="Bulk Message Utils" class="tabcontent" style="display:block;border:none"><div class="grid-container"><div class="grid-child" style="padding-right:10px"><label class="my-1 mr-2" for="wadgc_group">Choose this first:</label><select id="wadgc_group" class="w-100" name="wadgc_group"><option value="from_groups">From groups</option><option value="from_broadcasts">From specific broadcasts</option><option value="from_labels">From chats using labels</option><option value="from_groups_labels">From groups using labels</option><option value="from_countries">From specific countries</option><option value="from_contacts">From all contacts</option><option value="from_chats">From all open chats</option></select></div><div class="grid-child"><label class="my-1 mr-2" for="wadgc_type">Choose this next:</label><select id="wadgc_type" class="w-100" name="wadgc_type" multiple="true" aria-expanded="false" aria-multiselectable="true" aria-multiline="false"></select></div></div><div style="margin-top:3%;text-align:left" id="top_select_panel"><ul style="float:right"><li><label><p id="no_of_participants_ui">No. of participants:</p></label></li></ul><ul><li><label><input type="checkbox" id="select_all">Select all options below</label></li></ul><ui id="dwnsf_widget"></ui></div><div class="grid-container" id="option_main" style="margin-top:2%;grid-template-columns:33% 33% 33%"><ul><li><label><input type="checkbox" id="country_code" checked="" disabled="disabled"> Country code</label></li><li><label><input type="checkbox" id="phone_number" checked="" disabled="disabled"> Phone number</label></li><li><label><input type="checkbox" id="saved_name" checked="checked"> Saved name in phone</label></li><li><label><input type="checkbox" id="public_name" checked="checked"> Public display name</label></li><li><label><input type="checkbox" id="is_business"> Is business account?</label></li><li><label><input type="checkbox" id="is_blocked"> Is blocked contact?</label></li></ul><ul><li><label><input type="checkbox" id="labels"> Include labels</label></li><li><label><input type="checkbox" id="source"> source (group / contact)</label></li><li><label><input type="checkbox" id="source_name"> Include source name</label></li><li><label><input type="checkbox" id="saved_contacts"> Include saved contacts</label></li><li><label><input type="checkbox" id="past_participants"> Include Past Participants</label></li><li><label><input type="checkbox" id="requested_to_join"> Include Pending Requests</label></li></ul><ul><li><label><input type="checkbox" id="last_msg_status"> Have unread messages ?</label></li><li><label><input type="checkbox" id="last_msg_type"> Last message type</label></li><li><label><input type="checkbox" id="last_msg_date"> Last message date</label></li><li><label><input type="checkbox" id="last_msg_text"> Last message text</label></li><li><label><input id="include_admins" type="checkbox"> Include admins</label></li><li style="display:none"><label><input type="checkbox" id="biz_email"> Email from Business Profile<span style="color:red">(New)</span></label></li><li style="display:none"><label><input type="checkbox" id="biz_website"> Website from Business Profile<span style="color:red">(New)</span></label></li></ul><div></div><div><span id="download_free_btn" class="download_free_btn" style="display:block">Download (Free Trial)<span class="" style="float:right"><svg viewBox="0 0 19 20" width="19" height="20" class=""><path fill="currentColor" d="M3.8 6.7l5.7 5.7 5.7-5.7 1.6 1.6-7.3 7.2-7.3-7.2 1.6-1.6z"></path></svg></span></span></div><div><span id="download_btn" class="download_btn">Download (Full version)<span class="" style="float:right"><svg viewBox="0 0 19 20" width="19" height="20" class=""><path fill="currentColor" d="M3.8 6.7l5.7 5.7 5.7-5.7 1.6 1.6-7.3 7.2-7.3-7.2 1.6-1.6z"></path></svg></span></span></div></div><div style="margin-top:5%;text-align:left" id="notifcation_msg_warn"><h3>If its NOT working, please Update your WhatsApp on Mobile, after that Refresh this page and Try again. If you need any help, contacts us via link in footer</h3></div></div><div id="tab2_text" tab="Our Other Products" class="tabcontent" style="display:none;height:100%"><div style="display:flex;flex-flow:column;width:33%;height:50%"><a class="column-4 project-1" style="width:150px;float:left;margin-left:50px" target="_blank" href="https://chromewebstore.google.com/detail/wa-bulk-message-sender/oajgkebdeioegjkaohcipgblnkjibple"></a><a style="float:left" target="_blank" href="https://chromewebstore.google.com/detail/wa-bulk-message-sender/oajgkebdeioegjkaohcipgblnkjibple">Send Bulk Messages using Whatsapp</a></div><div style="display:flex;flex-flow:column;width:33%;height:50%"><a class="column-4 project-2" style="width:150px;float:left;margin-left:44px;background-color:#d3d3d3" target="_blank" href="https://bit.ly/amazon_utils"></a><a style="float:left;margin-left:44px" target="_blank" href="https://bit.ly/amazon_utils">Amazon Prime Filter</a></div><div style="display:flex;flex-flow:column;width:33%;height:50%"><a class="column-4 project-3" style="width:150px;float:left;background-color:#d3d3d3" target="_blank" href="#"></a><a style="float:left;margin-left:44px" target="_blank" href="#">Coming Soon ...</a></div></div></div><div id="tab3_text" tab="Group Utils" class="tabcontent"><span style="position:absolute;top:10%;right:2%;text-align:right"><a href="https://bit.ly/whatsapp_marketing_tool" target="_blank"><image id="image0" width="25%" height="25%" x="0" y="0" href="" class="image0"></image><b id="app_version" style="font-size:13px;display:block;margin-top:5px"></b></a><br></span><div class="container" style="padding-left:0!important;padding-right:4%!important"><div class="grid-container-full"><div class="grid-child" style="padding-right:10px"><label class="my-1 mr-2" for="wadgc_gutils_first">Choose this first:</label><select id="wadgc_gutils_first" class="w-100" name="wadgc_gutils_first"><option value="gutils_gwc">Using Label</option><option value="gutils_gwnf">Using New Numbers</option></select></div><div class="grid-child" id="wadgc_gutils_gname_container" style="display:table"><label class="my-1 mr-2" for="wadgc_gutils_gname">Add To Existing Group(s) - (You should be one of the admin):</label><select id="wadgc_gutils_gname" class="w-100" style="margin-bottom:11px!important" name="wadgc_gutils_gname" aria-expanded="false" aria-multiselectable="true" aria-multiline="false"></select><label class="my-1 mr-2" for="wadgc_gutils_gname">(OR)</label><label class="my-1 mr-2" for="wadgc_gutils_gname">*Create New Group(s):</label><input id="gutils_nw_group" style="width:100%;height:26%" class="w-100" name="gutils_nw_group" aria-expanded="false" placeholder="Enter the new group name"><br><br></div><div class="grid-child" id="wadgc_gutils_label_container" style="display:table"><label class="my-1 mr-2" for="wadgc_gutils_lname">Choose the label(s):</label><select id="wadgc_gutils_lname" class="w-100" name="wadgc_gutils_lname" multiple="true" aria-expanded="false" aria-multiselectable="true" aria-multiline="false"></select></div><div class="grid-child" id="gutils_give_numbers" style="display:none;padding-top:1.2%;width:100%"><label class="my-1 mr-2">Upload using file:</label><p id="phno_temp_file_p" style="position:relative"><input type="file" class="phnotempfile" id="phnotempfile" autocomplete="off"><br><span style="color:red;display:none" id="phnotempfile_error">File size must be less than 10 MB.</span><input type="hidden" id="phnotempfile_base64" value=""><input type="hidden" id="phnotempfile_name" value=""></p><label class="my-1 mr-2" for="gutils_phnos">(OR) Paste Numbers:</label><textarea id="gutils_phnos" class="w-100" style="width:100%;height:60%" name="gutils_phnos" aria-expanded="true" placeholder="Paste comma separated phone numbers with country code. eg: 919100916479,918341441706"></textarea></div></div><div class="grid-container" id="option_main" style="margin-top:7%;grid-template-columns:33% 33% 33%"><div></div><div><span id="crgp_btn" class="download_btn" style="float:left!important;width:100%;font-size:25px">Create / Update Group<span class="" style="float:center"></span></div><div></div></div></div></div><div id="wap_footer" style="width:100%;z-index:99999999;position:absolute;background:#fff;overflow:hidden auto;left:0;direction:ltr"><div class="footer-nav"><ul style="float:left"><li><span id="account_info" class="tip" data-text="Click to send private notes"></span></li></ul><ul style="padding:0 3px"><li><a id="coupon_link" class="loadlink" style="color:#ff0!important;cursor:pointer" target="_blank">Coupons</a></li><li class=""><a href="#" class="loadlink" id="subscribe_now" style="color:#8b0000!important">Cancel Subscription</a></li><li class="language dropdown" style="display:none"><a class="lang_sel loadlink" style="position:relative" href="javascript:;"><span>English</span><ul><li><span data-lang="en">English</span></li><li><span data-lang="tr">Türkçe</span></li><li><span data-lang="pt-BR">Português</span></li><li><span data-lang="fr">Français</span></li><li><span data-lang="es">Español</span></li><li><span data-lang="ru">Русский</span></li><li><span data-lang="ar">العربية</span></li></ul></a></li><li><a href="https://web.whatsapp.com/send/?phone=919100916479&text=Hi%20Veera%2C%20I%27m%20reaching%20out%20to%20you%20from%20extension%20help%20and%20support%20link" id="support" class="close-frame loadlink">Help &amp; Support</a></li><li><a href="https://chrome.google.com/webstore/detail/wa-download-group-phone-n/henhldbgljkagjabmpjnlphncpnfggcd/" class="loadlink" target="_blank">Extension Link</a></li><li><a href="https://sites.google.com/view/downloadwhatsappnumbers/" class="loadlink" target="_blank">Website</a></li></ul></div></div></div>';
	}

	function tabSelection(e) {
		if (this.id == 'tab1') {
			document.getElementById('tab2_text').style.display = 'none';
			document.getElementById('tab1_text').style.display = 'block';
			document.getElementById("tab1").classList.remove("deactiveBtn");
			document.getElementById("tab1").classList.add("activeBtn");
			document.getElementById("tab2").classList.add("deactiveBtn");
			document.getElementById("tab2").classList.remove("activeBtn");
		} else if (this.id == 'tab2') {
			document.getElementById('tab2_text').style.display = 'flex';
			document.getElementById('tab1_text').style.display = 'none';
			document.getElementById("tab2").classList.remove("deactiveBtn");
			document.getElementById("tab2").classList.add("activeBtn");
			document.getElementById("tab1").classList.add("deactiveBtn");
			document.getElementById("tab1").classList.remove("activeBtn");
		}
	}

})();