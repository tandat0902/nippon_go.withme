IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_Transaction]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_Transaction]
GO

/*
=========================================================================================================
  Module      : Transaction SQL File (nip_Transaction.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_Transaction] (
	[transaction_id] [nvarchar] (50) NOT NULL,
	[user_id] [uniqueidentifier] NOT NULL,
	[amount] [decimal] (18, 2) NOT NULL,
	[status] [nvarchar] (20) DEFAULT (N'Pending'),
	[payment_method] [nvarchar] (30) DEFAULT (N''),
	[date_created] [datetime] DEFAULT (GETDATE())
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Transaction] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_Transaction] PRIMARY KEY CLUSTERED ([transaction_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Transaction] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Transaction_nip_User] FOREIGN KEY([user_id])
	REFERENCES [dbo].[nip_User] ([user_id])
GO